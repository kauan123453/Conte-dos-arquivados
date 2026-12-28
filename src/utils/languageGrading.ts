import type { GradingMode, LanguageCode } from '../types/languages';

export type GradingVerdict =
  | 'exact'
  | 'accepted_special'
  | 'near_miss_typo'
  | 'wrong';

export type DiffTokenKind = 'ok' | 'special' | 'typo' | 'missing' | 'extra' | 'wrong';

export interface CharDiffSegment {
  text: string;
  kind: 'same' | 'special' | 'diff';
}

export interface WordDiffToken {
  kind: DiffTokenKind;
  userWord?: string;
  expectedWord?: string;
  charDiff?: CharDiffSegment[];
}

export interface GradingResult {
  verdict: GradingVerdict;
  bestExpected: string;
  reason?: 'special_chars' | 'accents' | 'digraph' | 'contraction' | 'typo';
  message: string;
  detailHint?: string;
  tokens: WordDiffToken[];
  editDistance: number;
  maxAllowedDistance: number;
  matchedWordCount: number;
  expectedWordCount: number;
  specialCharsUsed: string[];
}

const CONTRACTION_PAIRS: Array<[string, string]> = [
  ["i'm", 'i am'],
  ["you're", 'you are'],
  ["he's", 'he is'],
  ["she's", 'she is'],
  ["it's", 'it is'],
  ["we're", 'we are'],
  ["they're", 'they are'],
  ["that's", 'that is'],
  ["there's", 'there is'],
  ["what's", 'what is'],
  ["who's", 'who is'],
  ["where's", 'where is'],
  ["let's", 'let us'],
  ["don't", 'do not'],
  ["doesn't", 'does not'],
  ["didn't", 'did not'],
  ["isn't", 'is not'],
  ["aren't", 'are not'],
  ["wasn't", 'was not'],
  ["weren't", 'were not'],
  ["haven't", 'have not'],
  ["hasn't", 'has not'],
  ["hadn't", 'had not'],
  ["won't", 'will not'],
  ["wouldn't", 'would not'],
  ["can't", 'cannot'],
  ["can't", 'can not'],
  ["couldn't", 'could not'],
  ["shouldn't", 'should not'],
  ["mustn't", 'must not'],
  ["i've", 'i have'],
  ["you've", 'you have'],
  ["we've", 'we have'],
  ["they've", 'they have'],
  ["i'll", 'i will'],
  ["you'll", 'you will'],
  ["he'll", 'he will'],
  ["she'll", 'she will'],
  ["we'll", 'we will'],
  ["they'll", 'they will'],
  ["i'd", 'i would'],
  ["you'd", 'you would'],
  ["he'd", 'he would'],
  ["she'd", 'she would'],
  ["we'd", 'we would'],
  ["they'd", 'they would'],
];

/**
 * Clean casing, smart quotes, punctuation and extra spaces while preserving accents & ä/ö/ü/ß.
 */
export function cleanSentence(input: string): string {
  return input
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/[.,!?;:"()[\]{}„“”‚‘—–]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Strip diacritics (é->e, ä->a, ö->o, ü->u, ç->c, etc.) and fold German ß->ss.
 */
export function stripAccentsAndSpecial(input: string): string {
  return input
    .replace(/ß/g, 'ss')
    .replace(/ẞ/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/**
 * Fold German umlauts to their standard ASCII digraphs (ä->ae, ö->oe, ü->ue, ß->ss)
 * and strip remaining accents.
 */
export function foldGermanDigraphs(input: string): string {
  return input
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/**
 * Normalize English contractions to expanded form for comparison.
 */
export function expandContractions(input: string): string {
  let out = ` ${cleanSentence(input)} `;
  for (const [shortForm, fullForm] of CONTRACTION_PAIRS) {
    const escaped = shortForm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    out = out.replace(new RegExp(`(?<=\\s)${escaped}(?=\\s)`, 'g'), fullForm);
  }
  return out.replace(/\s+/g, ' ').trim();
}

/**
 * Check if a string contains German special characters or diacritics.
 */
export function extractSpecialChars(input: string): string[] {
  const matches = input.match(/[äöüßÄÖÜẞáéíóúâêîôûàèìòùãõç]/g);
  return matches ? Array.from(new Set(matches)) : [];
}

/**
 * Optimal String Alignment (Damerau-Levenshtein) distance supporting
 * insertions, deletions, substitutions, and adjacent transpositions (e.g. "hte" -> "the").
 */
export function damerauLevenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = 0; i <= m; i += 1) dp[i][0] = i;
  for (let j = 0; j <= n; j += 1) dp[0][j] = j;

  for (let i = 1; i <= m; i += 1) {
    for (let j = 1; j <= n; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost,
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
      }
    }
  }
  return dp[m][n];
}

function getAllowedDistance(expectedClean: string): number {
  const len = expectedClean.replace(/\s+/g, '').length;
  if (len <= 2) return 0;
  if (len <= 12) return 1;
  if (len <= 28) return 2;
  return 3;
}

function getAllowedWordDistance(word: string): number {
  const len = word.length;
  if (len <= 2) return 0;
  if (len <= 6) return 1;
  return 2;
}

/**
 * Character-level visual diff between a user word and an expected word.
 */
function buildCharDiff(userWord: string, expectedWord: string): CharDiffSegment[] {
  const u = userWord.toLowerCase();
  const e = expectedWord.toLowerCase();
  const m = u.length;
  const n = e.length;

  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = 0; i <= m; i += 1) dp[i][0] = i;
  for (let j = 0; j <= n; j += 1) dp[0][j] = j;

  for (let i = 1; i <= m; i += 1) {
    for (let j = 1; j <= n; j += 1) {
      const same = u[i - 1] === e[j - 1];
      const baseSame =
        !same && stripAccentsAndSpecial(u[i - 1]) === stripAccentsAndSpecial(e[j - 1]);
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (same ? 0 : baseSame ? 0.25 : 1),
      );
    }
  }

  const raw: CharDiffSegment[] = [];
  let i = m;
  let j = n;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0) {
      const same = u[i - 1] === e[j - 1];
      const baseSame =
        !same && stripAccentsAndSpecial(u[i - 1]) === stripAccentsAndSpecial(e[j - 1]);
      const stepCost = same ? 0 : baseSame ? 0.25 : 1;
      if (Math.abs(dp[i][j] - (dp[i - 1][j - 1] + stepCost)) < 0.001) {
        raw.push({
          text: expectedWord[j - 1],
          kind: same ? 'same' : baseSame ? 'special' : 'diff',
        });
        i -= 1;
        j -= 1;
        continue;
      }
    }
    if (j > 0 && Math.abs(dp[i][j] - (dp[i][j - 1] + 1)) < 0.001) {
      raw.push({ text: expectedWord[j - 1], kind: 'diff' });
      j -= 1;
    } else if (i > 0) {
      // Extra letter typed by user — skip inserting into expected display
      i -= 1;
    } else {
      break;
    }
  }

  raw.reverse();
  const merged: CharDiffSegment[] = [];
  for (const seg of raw) {
    const last = merged[merged.length - 1];
    if (last && last.kind === seg.kind) {
      last.text += seg.text;
    } else {
      merged.push({ ...seg });
    }
  }
  return merged;
}

function classifyWordPair(userWord: string, expectedWord: string): DiffTokenKind {
  const uc = cleanSentence(userWord);
  const ec = cleanSentence(expectedWord);
  if (uc === ec) return 'ok';
  if (stripAccentsAndSpecial(uc) === stripAccentsAndSpecial(ec)) return 'special';
  if (foldGermanDigraphs(uc) === foldGermanDigraphs(ec)) return 'special';
  const dist = damerauLevenshtein(stripAccentsAndSpecial(uc), stripAccentsAndSpecial(ec));
  if (dist <= getAllowedWordDistance(ec) && dist > 0) return 'typo';
  return 'wrong';
}

/**
 * Align user word array with expected word array so missing/extra words are clearly highlighted.
 */
export function buildWordDiffTokens(userRaw: string, expectedRaw: string): WordDiffToken[] {
  const userWords = cleanSentence(userRaw).split(' ').filter(Boolean);
  const expectedWords = expectedRaw
    .replace(/[.,!?;:"()[\]{}„“”‚‘—–]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean);

  const m = userWords.length;
  const n = expectedWords.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = 0; i <= m; i += 1) dp[i][0] = i * 1.2;
  for (let j = 0; j <= n; j += 1) dp[0][j] = j * 1.2;

  for (let i = 1; i <= m; i += 1) {
    for (let j = 1; j <= n; j += 1) {
      const kind = classifyWordPair(userWords[i - 1], expectedWords[j - 1]);
      const pairCost = kind === 'ok' ? 0 : kind === 'special' ? 0.15 : kind === 'typo' ? 0.6 : 1.5;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1.2,
        dp[i][j - 1] + 1.2,
        dp[i - 1][j - 1] + pairCost,
      );
    }
  }

  const tokens: WordDiffToken[] = [];
  let i = m;
  let j = n;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0) {
      const kind = classifyWordPair(userWords[i - 1], expectedWords[j - 1]);
      const pairCost = kind === 'ok' ? 0 : kind === 'special' ? 0.15 : kind === 'typo' ? 0.6 : 1.5;
      if (Math.abs(dp[i][j] - (dp[i - 1][j - 1] + pairCost)) < 0.001) {
        tokens.push({
          kind,
          userWord: userWords[i - 1],
          expectedWord: expectedWords[j - 1],
          charDiff:
            kind === 'typo' || kind === 'special'
              ? buildCharDiff(userWords[i - 1], expectedWords[j - 1])
              : undefined,
        });
        i -= 1;
        j -= 1;
        continue;
      }
    }
    if (j > 0 && Math.abs(dp[i][j] - (dp[i][j - 1] + 1.2)) < 0.001) {
      tokens.push({ kind: 'missing', expectedWord: expectedWords[j - 1] });
      j -= 1;
    } else if (i > 0) {
      tokens.push({ kind: 'extra', userWord: userWords[i - 1] });
      i -= 1;
    } else {
      break;
    }
  }

  return tokens.reverse();
}

/**
 * Create a progressive hint string for wrong attempts 1 and 2 (never reveals the whole answer on attempt 1).
 */
export function buildProgressiveTypeHint(
  tokens: WordDiffToken[],
  attemptNumber: number,
  expectedDisplay: string,
): string {
  const expectedWords = expectedDisplay
    .replace(/[.,!?;:"()[\]{}„“”‚‘—–]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean);

  const missingCount = tokens.filter((t) => t.kind === 'missing').length;
  const extraCount = tokens.filter((t) => t.kind === 'extra').length;
  const okCount = tokens.filter((t) => t.kind === 'ok' || t.kind === 'special').length;
  const typoCount = tokens.filter((t) => t.kind === 'typo').length;

  if (attemptNumber === 1) {
    const parts: string[] = [];
    if (missingCount > 0 && extraCount === 0) {
      parts.push(`Falta${missingCount > 1 ? 'm' : ''} ${missingCount} palavra${missingCount > 1 ? 's' : ''} (a frase tem ${expectedWords.length}).`);
    } else if (extraCount > 0 && missingCount === 0) {
      parts.push(`Tem ${extraCount} palavra${extraCount > 1 ? 's' : ''} sobrando (a frase tem ${expectedWords.length}).`);
    } else if (missingCount > 0 || extraCount > 0) {
      parts.push(`A resposta esperada tem ${expectedWords.length} palavra${expectedWords.length > 1 ? 's' : ''}.`);
    }
    if (okCount > 0) {
      parts.push(`Você já acertou ${okCount} palavra${okCount > 1 ? 's' : ''}!`);
    }
    if (typoCount > 0) {
      parts.push('Confira a ortografia das palavras marcadas em laranja.');
    }
    if (parts.length === 0) {
      parts.push(`A frase começa com "${expectedWords[0]?.slice(0, 1) || ''}..." e tem ${expectedWords.length} palavra${expectedWords.length > 1 ? 's' : ''}.`);
    }
    return parts.join(' ');
  }

  // Attempt 2: stronger clue — mask wrong/missing words keeping first 1-2 letters!
  const masked = tokens
    .filter((t) => t.kind !== 'extra' && t.expectedWord)
    .map((t) => {
      const w = t.expectedWord!;
      if (t.kind === 'ok' || t.kind === 'special') return w;
      const keep = w.length <= 2 ? 1 : w.length <= 5 ? 1 : 2;
      return `${w.slice(0, keep)}${'_'.repeat(Math.max(1, w.length - keep))}`;
    })
    .join(' ');

  return `Dica forte: ${masked}`;
}

/**
 * Full grading engine for written answers (type steps & optional typed fill steps).
 */
export function gradeWrittenAnswer(
  userInput: string,
  acceptedAnswers: string[],
  displayAnswer: string,
  language: LanguageCode,
  mode: GradingMode,
): GradingResult {
  const userClean = cleanSentence(userInput);
  const userStripped = stripAccentsAndSpecial(userClean);
  const userDigraph = foldGermanDigraphs(userClean);
  const userExpanded = expandContractions(userClean);

  const candidates = acceptedAnswers.length > 0 ? acceptedAnswers : [displayAnswer];

  // 1. Exact match (ignoring casing, punctuation, spacing)
  for (const ans of candidates) {
    if (cleanSentence(ans) === userClean) {
      return {
        verdict: 'exact',
        bestExpected: ans,
        message: 'Resposta exata!',
        tokens: buildWordDiffTokens(userInput, ans),
        editDistance: 0,
        maxAllowedDistance: getAllowedDistance(userClean),
        matchedWordCount: userClean.split(' ').filter(Boolean).length,
        expectedWordCount: cleanSentence(ans).split(' ').filter(Boolean).length,
        specialCharsUsed: extractSpecialChars(ans),
      };
    }
  }

  // 2. Only German special characters (ä ö ü ß) or diacritics/accents differ
  for (const ans of candidates) {
    const ansClean = cleanSentence(ans);
    if (stripAccentsAndSpecial(ansClean) === userStripped) {
      const specials = extractSpecialChars(ans);
      const isGermanSpecial = specials.some((ch) => 'äöüßÄÖÜẞ'.includes(ch));
      const tokens = buildWordDiffTokens(userInput, ans);
      const reason = isGermanSpecial ? 'special_chars' : 'accents';
      const label =
        language === 'de' && isGermanSpecial
          ? 'letras especiais alemãs (ä, ö, ü, ß)'
          : 'acentos';

      if (mode === 'flexible') {
        return {
          verdict: 'accepted_special',
          bestExpected: ans,
          reason,
          message: `Correto! Atenção às ${label}.`,
          detailHint: `Grafia ideal: ${ans}`,
          tokens,
          editDistance: 0,
          maxAllowedDistance: getAllowedDistance(ansClean),
          matchedWordCount: tokens.filter((t) => t.kind === 'ok' || t.kind === 'special').length,
          expectedWordCount: cleanSentence(ans).split(' ').filter(Boolean).length,
          specialCharsUsed: specials,
        };
      }

      return {
        verdict: 'wrong',
        bestExpected: ans,
        reason,
        message: `Quase! No modo rigoroso, use corretamente as ${label}.`,
        detailHint:
          specials.length > 0
            ? `Dica: esta resposta usa ${specials.join(' ')}.`
            : 'Revise os acentos da frase.',
        tokens,
        editDistance: 1,
        maxAllowedDistance: 0,
        matchedWordCount: tokens.filter((t) => t.kind === 'ok' || t.kind === 'special').length,
        expectedWordCount: cleanSentence(ans).split(' ').filter(Boolean).length,
        specialCharsUsed: specials,
      };
    }
  }

  // 3. German digraph equivalence (ae <-> ä, oe <-> ö, ue <-> ü, ss <-> ß)
  if (language === 'de') {
    for (const ans of candidates) {
      const ansClean = cleanSentence(ans);
      if (foldGermanDigraphs(ansClean) === userDigraph) {
        const specials = extractSpecialChars(ans);
        const tokens = buildWordDiffTokens(userInput, ans);
        if (mode === 'flexible') {
          return {
            verdict: 'accepted_special',
            bestExpected: ans,
            reason: 'digraph',
            message: 'Correto! Forma alternativa aceita (ae/oe/ue/ss).',
            detailHint: `Com letras especiais: ${ans}`,
            tokens,
            editDistance: 0,
            maxAllowedDistance: getAllowedDistance(ansClean),
            matchedWordCount: tokens.filter((t) => t.kind === 'ok' || t.kind === 'special').length,
            expectedWordCount: cleanSentence(ans).split(' ').filter(Boolean).length,
            specialCharsUsed: specials,
          };
        }
        return {
          verdict: 'wrong',
          bestExpected: ans,
          reason: 'digraph',
          message: 'No modo rigoroso, prefira usar as letras especiais (ä, ö, ü, ß).',
          detailHint:
            specials.length > 0
              ? `Experimente usar: ${specials.join(' ')}`
              : undefined,
          tokens,
          editDistance: 1,
          maxAllowedDistance: 0,
          matchedWordCount: tokens.filter((t) => t.kind === 'ok' || t.kind === 'special').length,
          expectedWordCount: cleanSentence(ans).split(' ').filter(Boolean).length,
          specialCharsUsed: specials,
        };
      }
    }
  }

  // 4. English contractions equivalence (e.g. "I'm" <-> "I am", "don't" <-> "do not")
  if (language === 'en') {
    for (const ans of candidates) {
      const ansClean = cleanSentence(ans);
      const ansExpanded = expandContractions(ansClean);
      if (
        stripAccentsAndSpecial(ansExpanded) === stripAccentsAndSpecial(userExpanded) &&
        userExpanded !== userClean
      ) {
        const tokens = buildWordDiffTokens(userInput, ans);
        return {
          verdict: 'accepted_special',
          bestExpected: ans,
          reason: 'contraction',
          message: 'Correto! Forma contraída/expandida equivalente.',
          detailHint: `Também escrito como: ${ans}`,
          tokens,
          editDistance: 0,
          maxAllowedDistance: getAllowedDistance(ansClean),
          matchedWordCount: tokens.length,
          expectedWordCount: cleanSentence(ans).split(' ').filter(Boolean).length,
          specialCharsUsed: [],
        };
      }
      if (
        stripAccentsAndSpecial(ansExpanded) === stripAccentsAndSpecial(userExpanded) &&
        ansExpanded !== ansClean
      ) {
        const tokens = buildWordDiffTokens(userInput, ans);
        return {
          verdict: 'accepted_special',
          bestExpected: ans,
          reason: 'contraction',
          message: 'Correto! Forma contraída/expandida equivalente.',
          detailHint: `Forma sugerida: ${ans}`,
          tokens,
          editDistance: 0,
          maxAllowedDistance: getAllowedDistance(ansClean),
          matchedWordCount: tokens.length,
          expectedWordCount: cleanSentence(ans).split(' ').filter(Boolean).length,
          specialCharsUsed: [],
        };
      }
    }
  }

  // 5. Find closest candidate by Damerau-Levenshtein distance
  let bestCandidate = candidates[0] || displayAnswer;
  let bestDist = Infinity;
  let bestAllowed = 0;

  for (const ans of candidates) {
    const ansClean = cleanSentence(ans);
    const ansStripped = stripAccentsAndSpecial(ansClean);
    const ansExpanded = language === 'en' ? stripAccentsAndSpecial(expandContractions(ansClean)) : ansStripped;
    const userCmp = language === 'en' ? stripAccentsAndSpecial(userExpanded) : userStripped;

    const dDirect = damerauLevenshtein(userStripped, ansStripped);
    const dExpanded = damerauLevenshtein(userCmp, ansExpanded);
    const dist = Math.min(dDirect, dExpanded);
    const allowed = getAllowedDistance(ansClean);

    if (dist < bestDist) {
      bestDist = dist;
      bestCandidate = ans;
      bestAllowed = allowed;
    }
  }

  const tokens = buildWordDiffTokens(userInput, bestCandidate);
  const matchedWordCount = tokens.filter((t) => t.kind === 'ok' || t.kind === 'special').length;
  const expectedWordCount = cleanSentence(bestCandidate).split(' ').filter(Boolean).length;
  const typoWords = tokens.filter((t) => t.kind === 'typo');
  const hasBigStructuralGap =
    Math.abs(tokens.filter((t) => t.kind === 'missing').length - tokens.filter((t) => t.kind === 'extra').length) >= 2;

  // Check for near-miss typo (either total distance within margin OR up to 2 minor single-word typos in multi-word phrases)
  const isSmallTypo =
    bestDist > 0 &&
    !hasBigStructuralGap &&
    (bestDist <= bestAllowed ||
      (expectedWordCount >= 3 &&
        matchedWordCount >= expectedWordCount - 2 &&
        typoWords.length > 0 &&
        typoWords.length <= 2 &&
        tokens.every((t) => t.kind !== 'missing' && t.kind !== 'extra' && t.kind !== 'wrong')));

  if (isSmallTypo && mode === 'flexible') {
    const typoDesc =
      bestDist === 1
        ? '1 letrinha de diferença'
        : `${bestDist} letras de diferença`;
    return {
      verdict: 'near_miss_typo',
      bestExpected: bestCandidate,
      reason: 'typo',
      message: `Quase lá! Detectamos ${typoDesc}.`,
      detailHint: 'Você pode corrigir agora (sem gastar chance!) ou aceitar como correta.',
      tokens,
      editDistance: bestDist,
      maxAllowedDistance: bestAllowed,
      matchedWordCount,
      expectedWordCount,
      specialCharsUsed: extractSpecialChars(bestCandidate),
    };
  }

  return {
    verdict: 'wrong',
    bestExpected: bestCandidate,
    reason: isSmallTypo ? 'typo' : undefined,
    message: isSmallTypo
      ? `Muito perto! Só ${bestDist === 1 ? '1 letra' : `${bestDist} letras`} fora do lugar.`
      : 'Ainda não está certo.',
    detailHint: undefined,
    tokens,
    editDistance: bestDist,
    maxAllowedDistance: bestAllowed,
    matchedWordCount,
    expectedWordCount,
    specialCharsUsed: extractSpecialChars(bestCandidate),
  };
}
