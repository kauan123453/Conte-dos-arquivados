import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  db,
  handleFirestoreError,
  OperationType,
} from './firebase';
import {
  ALLOWED_STATUSES,
  clampString,
  isValidId,
  sanitizeCompletedActs,
  sanitizeDisplayName,
  sanitizeNote,
  VALIDATION_LIMITS,
} from './validation';
import type {
  CustomActInput,
  CustomTopicRecord,
  GradeId,
  StudentProfile,
  StudyStatus,
  SubjectId,
  TopicProgressRecord,
  TutorChatMessage,
  TutorChatThread,
} from '../types/curriculum';

const LOCAL_PROGRESS_KEY = 'acervo_bncc_local_progress_v1';
const LOCAL_CUSTOM_KEY = 'acervo_bncc_local_custom_v1';
const LOCAL_PROFILE_KEY = 'acervo_bncc_local_profile_v1';
const LOCAL_TUTOR_CHATS_KEY = 'acervo_bncc_local_tutor_chats_v1';

// --- Local Storage Helpers (Guest / Offline Backup) ---
export function loadLocalProfile(): StudentProfile | null {
  try {
    const raw = localStorage.getItem(LOCAL_PROFILE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as StudentProfile) : null;
  } catch {
    return null;
  }
}

export function saveLocalProfile(profile: StudentProfile): void {
  try {
    localStorage.setItem(LOCAL_PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // ignore storage quota errors
  }
}

export function loadLocalProgress(): Record<string, TopicProgressRecord> {
  try {
    const raw = localStorage.getItem(LOCAL_PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveLocalProgressMap(map: Record<string, TopicProgressRecord>): void {
  try {
    localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

export function loadLocalCustomTopics(): CustomTopicRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_CUSTOM_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLocalCustomTopics(topics: CustomTopicRecord[]): void {
  try {
    localStorage.setItem(LOCAL_CUSTOM_KEY, JSON.stringify(topics));
  } catch {
    // ignore storage quota errors
  }
}

export function loadLocalTutorChats(): TutorChatThread[] {
  try {
    const raw = localStorage.getItem(LOCAL_TUTOR_CHATS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((c) => c && typeof c.id === 'string' && Array.isArray(c.messages))
      .slice(0, 50) as TutorChatThread[];
  } catch {
    return [];
  }
}

export function saveLocalTutorChats(chats: TutorChatThread[]): void {
  try {
    localStorage.setItem(LOCAL_TUTOR_CHATS_KEY, JSON.stringify(chats.slice(0, 50)));
  } catch {
    // ignore storage quota errors
  }
}

function normalizeStatus(status: StudyStatus): StudyStatus {
  return ALLOWED_STATUSES.includes(status) ? status : 'nao_iniciado';
}

function sanitizeCustomActs(acts: CustomActInput[]): CustomActInput[] {
  return acts
    .slice(0, VALIDATION_LIMITS.CUSTOM_ACTS_MAX)
    .map((act, index) => {
      const cleaned: CustomActInput = {
        id: clampString(act.id || `ato-${index + 1}`, VALIDATION_LIMITS.CUSTOM_ACT_ID_MAX).replace(/[^a-zA-Z0-9_\-]/g, '-') || `ato-${index + 1}`,
        label: clampString(act.label || `Ato ${index + 1}`, VALIDATION_LIMITS.CUSTOM_ACT_LABEL_MAX),
        title: clampString(act.title || `Etapa ${index + 1}`, VALIDATION_LIMITS.CUSTOM_ACT_TITLE_MAX),
        content: clampString(act.content || '', VALIDATION_LIMITS.CUSTOM_ACT_CONTENT_MAX),
      };
      if (act.period && act.period.trim()) {
        cleaned.period = clampString(act.period, VALIDATION_LIMITS.CUSTOM_ACT_PERIOD_MAX);
      }
      if (act.keyPoint && act.keyPoint.trim()) {
        cleaned.keyPoint = clampString(act.keyPoint, VALIDATION_LIMITS.CUSTOM_ACT_KEYPOINT_MAX);
      }
      return cleaned;
    })
    .filter((act) => act.title.length > 0 || act.content.length > 0);
}

function sanitizeAge(age: number | null | undefined): number | undefined {
  if (typeof age !== 'number' || !Number.isFinite(age)) return undefined;
  const rounded = Math.round(age);
  if (rounded < VALIDATION_LIMITS.AGE_MIN || rounded > VALIDATION_LIMITS.AGE_MAX) {
    return undefined;
  }
  return rounded;
}

// --- Cloud Firestore Helpers ---
export async function fetchUserProfile(uid: string): Promise<StudentProfile | null> {
  if (!isValidId(uid)) return null;
  const userPath = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      displayName: typeof data.displayName === 'string' ? data.displayName : 'Estudante',
      age: typeof data.age === 'number' ? data.age : null,
      schoolName: typeof data.schoolName === 'string' ? data.schoolName : '',
      studyGoal: typeof data.studyGoal === 'string' ? data.studyGoal : '',
      preferredGradeId: typeof data.preferredGradeId === 'string' ? (data.preferredGradeId as GradeId) : undefined,
      termsVersion: typeof data.termsVersion === 'string' ? data.termsVersion : undefined,
      termsAcceptedAt: typeof data.termsAcceptedAt === 'string' ? data.termsAcceptedAt : undefined,
      guardianConsent: typeof data.guardianConsent === 'boolean' ? data.guardianConsent : undefined,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }
}

export async function ensureUserProfile(
  uid: string,
  displayName: string | null | undefined,
  extra?: Partial<StudentProfile>,
): Promise<StudentProfile> {
  if (!isValidId(uid)) {
    return { displayName: sanitizeDisplayName(displayName) };
  }
  const userPath = `users/${uid}`;
  const userRef = doc(db, 'users', uid);
  try {
    const snap = await getDoc(userRef);
    const safeName = sanitizeDisplayName(extra?.displayName || displayName);
    const safeAge = sanitizeAge(extra?.age);
    const safeSchool =
      typeof extra?.schoolName === 'string'
        ? clampString(extra.schoolName, VALIDATION_LIMITS.SCHOOL_NAME_MAX)
        : undefined;
    const safeGoal =
      typeof extra?.studyGoal === 'string'
        ? clampString(extra.studyGoal, VALIDATION_LIMITS.STUDY_GOAL_MAX)
        : undefined;
    const safeGrade = extra?.preferredGradeId
      ? (clampString(extra.preferredGradeId, VALIDATION_LIMITS.GRADE_ID_MAX) as GradeId)
      : undefined;
    const safeTermsVersion =
      typeof extra?.termsVersion === 'string' && extra.termsVersion.trim().length > 0
        ? clampString(extra.termsVersion, VALIDATION_LIMITS.TERMS_VERSION_MAX)
        : undefined;
    const safeTermsAcceptedAt =
      typeof extra?.termsAcceptedAt === 'string' && extra.termsAcceptedAt.trim().length > 0
        ? clampString(extra.termsAcceptedAt, VALIDATION_LIMITS.TERMS_ACCEPTED_AT_MAX)
        : undefined;
    const safeGuardianConsent =
      typeof extra?.guardianConsent === 'boolean' ? extra.guardianConsent : undefined;

    if (!snap.exists()) {
      const payload: Record<string, unknown> = {
        ownerId: uid,
        displayName: safeName,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (safeGrade) payload.preferredGradeId = safeGrade;
      if (safeAge !== undefined) payload.age = safeAge;
      if (safeSchool !== undefined && safeSchool.length > 0) payload.schoolName = safeSchool;
      if (safeGoal !== undefined && safeGoal.length > 0) payload.studyGoal = safeGoal;
      if (safeTermsVersion) payload.termsVersion = safeTermsVersion;
      if (safeTermsAcceptedAt) payload.termsAcceptedAt = safeTermsAcceptedAt;
      if (safeGuardianConsent !== undefined) payload.guardianConsent = safeGuardianConsent;
      await setDoc(userRef, payload);
      return {
        displayName: safeName,
        age: safeAge ?? null,
        schoolName: safeSchool ?? '',
        studyGoal: safeGoal ?? '',
        preferredGradeId: safeGrade,
        termsVersion: safeTermsVersion,
        termsAcceptedAt: safeTermsAcceptedAt,
        guardianConsent: safeGuardianConsent,
      };
    }

    const current = snap.data();
    if (extra) {
      const updatePayload: Record<string, unknown> = {
        displayName: safeName,
        updatedAt: serverTimestamp(),
      };
      if (safeGrade) updatePayload.preferredGradeId = safeGrade;
      if (safeAge !== undefined) updatePayload.age = safeAge;
      if (safeSchool !== undefined) updatePayload.schoolName = safeSchool;
      if (safeGoal !== undefined) updatePayload.studyGoal = safeGoal;
      if (safeTermsVersion) updatePayload.termsVersion = safeTermsVersion;
      if (safeTermsAcceptedAt) updatePayload.termsAcceptedAt = safeTermsAcceptedAt;
      if (safeGuardianConsent !== undefined) updatePayload.guardianConsent = safeGuardianConsent;
      await updateDoc(userRef, updatePayload);
      return {
        displayName: safeName,
        age: safeAge ?? (typeof current.age === 'number' ? current.age : null),
        schoolName: safeSchool ?? (typeof current.schoolName === 'string' ? current.schoolName : ''),
        studyGoal: safeGoal ?? (typeof current.studyGoal === 'string' ? current.studyGoal : ''),
        preferredGradeId:
          safeGrade ??
          (typeof current.preferredGradeId === 'string'
            ? (current.preferredGradeId as GradeId)
            : undefined),
        termsVersion:
          safeTermsVersion ??
          (typeof current.termsVersion === 'string' ? current.termsVersion : undefined),
        termsAcceptedAt:
          safeTermsAcceptedAt ??
          (typeof current.termsAcceptedAt === 'string' ? current.termsAcceptedAt : undefined),
        guardianConsent:
          safeGuardianConsent ??
          (typeof current.guardianConsent === 'boolean' ? current.guardianConsent : undefined),
      };
    }

    return {
      displayName: typeof current.displayName === 'string' ? current.displayName : safeName,
      age: typeof current.age === 'number' ? current.age : null,
      schoolName: typeof current.schoolName === 'string' ? current.schoolName : '',
      studyGoal: typeof current.studyGoal === 'string' ? current.studyGoal : '',
      preferredGradeId:
        typeof current.preferredGradeId === 'string'
          ? (current.preferredGradeId as GradeId)
          : undefined,
      termsVersion: typeof current.termsVersion === 'string' ? current.termsVersion : undefined,
      termsAcceptedAt:
        typeof current.termsAcceptedAt === 'string' ? current.termsAcceptedAt : undefined,
      guardianConsent:
        typeof current.guardianConsent === 'boolean' ? current.guardianConsent : undefined,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }
}

export async function fetchUserProgress(
  uid: string,
): Promise<Record<string, TopicProgressRecord>> {
  const path = `users/${uid}/topicProgress`;
  try {
    const q = query(
      collection(db, 'users', uid, 'topicProgress'),
      where('ownerId', '==', uid),
      limit(500),
    );
    const snap = await getDocs(q);
    const result: Record<string, TopicProgressRecord> = {};
    snap.forEach((docSnap) => {
      const data = docSnap.data();
      result[docSnap.id] = {
        ownerId: data.ownerId,
        topicId: data.topicId,
        gradeId: data.gradeId as GradeId,
        subjectId: data.subjectId as SubjectId,
        status: normalizeStatus(data.status as StudyStatus),
        isFavorite: Boolean(data.isFavorite),
        completedActs: Array.isArray(data.completedActs) ? data.completedActs : [],
        note: typeof data.note === 'string' ? data.note : '',
        updatedAtMs: data.updatedAt?.toMillis?.() ?? Date.now(),
      };
    });
    return result;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveTopicProgressCloud(
  uid: string,
  record: Omit<TopicProgressRecord, 'ownerId' | 'updatedAtMs'>,
  existsInCloud: boolean,
): Promise<void> {
  if (!isValidId(uid) || !isValidId(record.topicId)) return;
  const path = `users/${uid}/topicProgress/${record.topicId}`;
  const docRef = doc(db, 'users', uid, 'topicProgress', record.topicId);
  const safeStatus = normalizeStatus(record.status);
  const safeActs = sanitizeCompletedActs(record.completedActs);
  const safeNote = sanitizeNote(record.note);

  try {
    if (existsInCloud) {
      await updateDoc(docRef, {
        status: safeStatus,
        isFavorite: Boolean(record.isFavorite),
        completedActs: safeActs,
        note: safeNote,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        ownerId: uid,
        topicId: record.topicId,
        gradeId: clampString(record.gradeId, VALIDATION_LIMITS.GRADE_ID_MAX),
        subjectId: clampString(record.subjectId, VALIDATION_LIMITS.SUBJECT_ID_MAX),
        status: safeStatus,
        isFavorite: Boolean(record.isFavorite),
        completedActs: safeActs,
        note: safeNote,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(
      error,
      existsInCloud ? OperationType.UPDATE : OperationType.CREATE,
      path,
    );
  }
}

export async function fetchUserCustomTopics(
  uid: string,
): Promise<CustomTopicRecord[]> {
  const path = `users/${uid}/customTopics`;
  try {
    const q = query(
      collection(db, 'users', uid, 'customTopics'),
      where('ownerId', '==', uid),
      limit(200),
    );
    const snap = await getDocs(q);
    const list: CustomTopicRecord[] = [];
    snap.forEach((docSnap) => {
      const data = docSnap.data();
      list.push({
        id: docSnap.id,
        ownerId: data.ownerId,
        title: typeof data.title === 'string' ? data.title : 'Sem título',
        gradeId: data.gradeId as GradeId,
        subjectId: data.subjectId as SubjectId,
        bnccCode: typeof data.bnccCode === 'string' ? data.bnccCode : '',
        summary: typeof data.summary === 'string' ? data.summary : '',
        acts: Array.isArray(data.acts) ? data.acts : [],
        status: normalizeStatus(data.status as StudyStatus),
        isFavorite: Boolean(data.isFavorite),
        note: typeof data.note === 'string' ? data.note : '',
        updatedAtMs: data.updatedAt?.toMillis?.() ?? Date.now(),
      });
    });
    return list.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCustomTopicCloud(
  uid: string,
  topic: Omit<CustomTopicRecord, 'ownerId' | 'updatedAtMs'>,
  existsInCloud: boolean,
): Promise<void> {
  if (!isValidId(uid) || !isValidId(topic.id)) return;
  const path = `users/${uid}/customTopics/${topic.id}`;
  const docRef = doc(db, 'users', uid, 'customTopics', topic.id);

  const safeTitle = clampString(topic.title, VALIDATION_LIMITS.CUSTOM_TITLE_MAX);
  if (safeTitle.length < VALIDATION_LIMITS.CUSTOM_TITLE_MIN) {
    throw new Error('O título precisa ter pelo menos 2 caracteres.');
  }

  const safePayload = {
    title: safeTitle,
    gradeId: clampString(topic.gradeId, VALIDATION_LIMITS.GRADE_ID_MAX),
    subjectId: clampString(topic.subjectId, VALIDATION_LIMITS.SUBJECT_ID_MAX),
    bnccCode: clampString(topic.bnccCode, VALIDATION_LIMITS.CUSTOM_BNCC_MAX),
    summary: clampString(topic.summary, VALIDATION_LIMITS.CUSTOM_SUMMARY_MAX),
    acts: sanitizeCustomActs(topic.acts),
    status: normalizeStatus(topic.status),
    isFavorite: Boolean(topic.isFavorite),
    note: sanitizeNote(topic.note),
    updatedAt: serverTimestamp(),
  };

  try {
    if (existsInCloud) {
      await updateDoc(docRef, safePayload);
    } else {
      await setDoc(docRef, {
        ownerId: uid,
        ...safePayload,
        createdAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(
      error,
      existsInCloud ? OperationType.UPDATE : OperationType.CREATE,
      path,
    );
  }
}

export async function deleteCustomTopicCloud(
  uid: string,
  topicId: string,
): Promise<void> {
  if (!isValidId(uid) || !isValidId(topicId)) return;
  const path = `users/${uid}/customTopics/${topicId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'customTopics', topicId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function importLocalDataToCloud(
  uid: string,
  localProgress: Record<string, TopicProgressRecord>,
  localCustom: CustomTopicRecord[],
  existingProgressIds: Set<string>,
  existingCustomIds: Set<string>,
): Promise<number> {
  let count = 0;
  const batch = writeBatch(db);

  for (const record of Object.values(localProgress)) {
    if (!isValidId(record.topicId) || existingProgressIds.has(record.topicId)) continue;
    const ref = doc(db, 'users', uid, 'topicProgress', record.topicId);
    batch.set(ref, {
      ownerId: uid,
      topicId: record.topicId,
      gradeId: clampString(record.gradeId, VALIDATION_LIMITS.GRADE_ID_MAX),
      subjectId: clampString(record.subjectId, VALIDATION_LIMITS.SUBJECT_ID_MAX),
      status: normalizeStatus(record.status),
      isFavorite: Boolean(record.isFavorite),
      completedActs: sanitizeCompletedActs(record.completedActs),
      note: sanitizeNote(record.note),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    count++;
    if (count >= 400) break;
  }

  for (const item of localCustom) {
    if (!isValidId(item.id) || existingCustomIds.has(item.id)) continue;
    if (item.title.trim().length < 2) continue;
    const ref = doc(db, 'users', uid, 'customTopics', item.id);
    batch.set(ref, {
      ownerId: uid,
      title: clampString(item.title, VALIDATION_LIMITS.CUSTOM_TITLE_MAX),
      gradeId: clampString(item.gradeId, VALIDATION_LIMITS.GRADE_ID_MAX),
      subjectId: clampString(item.subjectId, VALIDATION_LIMITS.SUBJECT_ID_MAX),
      bnccCode: clampString(item.bnccCode, VALIDATION_LIMITS.CUSTOM_BNCC_MAX),
      summary: clampString(item.summary, VALIDATION_LIMITS.CUSTOM_SUMMARY_MAX),
      acts: sanitizeCustomActs(item.acts),
      status: normalizeStatus(item.status),
      isFavorite: Boolean(item.isFavorite),
      note: sanitizeNote(item.note),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    count++;
    if (count >= 450) break;
  }

  if (count > 0) {
    try {
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${uid}/batchImport`);
    }
  }
  return count;
}

export function clearAllLocalData(): void {
  try {
    localStorage.removeItem(LOCAL_PROGRESS_KEY);
    localStorage.removeItem(LOCAL_CUSTOM_KEY);
    localStorage.removeItem(LOCAL_PROFILE_KEY);
    localStorage.removeItem(LOCAL_TUTOR_CHATS_KEY);
  } catch {
    // ignore storage errors
  }
}

function sanitizeTutorMessages(messages: TutorChatMessage[]): TutorChatMessage[] {
  return messages
    .slice(-VALIDATION_LIMITS.TUTOR_CHAT_MESSAGES_MAX)
    .map((m, idx) => ({
      id:
        clampString(m.id || `m-${idx + 1}`, VALIDATION_LIMITS.TUTOR_CHAT_MSG_ID_MAX).replace(
          /[^a-zA-Z0-9_\-]/g,
          '-',
        ) || `m-${idx + 1}`,
      role: m.role === 'assistant' ? ('assistant' as const) : ('user' as const),
      text: (typeof m.text === 'string' ? m.text : '').slice(
        0,
        VALIDATION_LIMITS.TUTOR_CHAT_MSG_TEXT_MAX,
      ),
      createdAtMs: Number.isFinite(m.createdAtMs) ? Math.round(m.createdAtMs) : Date.now(),
    }))
    .filter((m) => m.text.length > 0);
}

export async function fetchUserTutorChats(uid: string): Promise<TutorChatThread[]> {
  if (!isValidId(uid)) return [];
  const path = `users/${uid}/tutorChats`;
  try {
    const q = query(
      collection(db, 'users', uid, 'tutorChats'),
      where('ownerId', '==', uid),
      limit(50),
    );
    const snap = await getDocs(q);
    const list: TutorChatThread[] = [];
    snap.forEach((docSnap) => {
      const data = docSnap.data();
      list.push({
        id: docSnap.id,
        ownerId: data.ownerId,
        title:
          typeof data.title === 'string' && data.title.trim()
            ? data.title
            : 'Conversa salva',
        topicId: typeof data.topicId === 'string' ? data.topicId : undefined,
        topicTitle: typeof data.topicTitle === 'string' ? data.topicTitle : undefined,
        messages: Array.isArray(data.messages) ? (data.messages as TutorChatMessage[]) : [],
        updatedAtMs: data.updatedAt?.toMillis?.() ?? Date.now(),
      });
    });
    return list.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveTutorChatCloud(
  uid: string,
  chat: Omit<TutorChatThread, 'ownerId' | 'updatedAtMs'>,
  existsInCloud: boolean,
): Promise<void> {
  if (!isValidId(uid) || !isValidId(chat.id)) return;
  const path = `users/${uid}/tutorChats/${chat.id}`;
  const docRef = doc(db, 'users', uid, 'tutorChats', chat.id);
  const safeTitle =
    clampString(chat.title || 'Nova conversa', VALIDATION_LIMITS.TUTOR_CHAT_TITLE_MAX) ||
    'Nova conversa';
  const safeMessages = sanitizeTutorMessages(chat.messages);

  try {
    if (existsInCloud) {
      await updateDoc(docRef, {
        title: safeTitle,
        messages: safeMessages,
        updatedAt: serverTimestamp(),
      });
    } else {
      const payload: Record<string, unknown> = {
        ownerId: uid,
        title: safeTitle,
        messages: safeMessages,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (chat.topicId && isValidId(chat.topicId)) {
        payload.topicId = chat.topicId;
      }
      if (chat.topicTitle && chat.topicTitle.trim()) {
        payload.topicTitle = clampString(
          chat.topicTitle,
          VALIDATION_LIMITS.TUTOR_CHAT_TOPIC_TITLE_MAX,
        );
      }
      await setDoc(docRef, payload);
    }
  } catch (error) {
    handleFirestoreError(
      error,
      existsInCloud ? OperationType.UPDATE : OperationType.CREATE,
      path,
    );
  }
}

export async function renameTutorChatCloud(
  uid: string,
  chatId: string,
  title: string,
): Promise<void> {
  if (!isValidId(uid) || !isValidId(chatId)) return;
  const path = `users/${uid}/tutorChats/${chatId}`;
  const safeTitle =
    clampString(title || 'Conversa salva', VALIDATION_LIMITS.TUTOR_CHAT_TITLE_MAX) ||
    'Conversa salva';
  try {
    await updateDoc(doc(db, 'users', uid, 'tutorChats', chatId), {
      title: safeTitle,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteTutorChatCloud(uid: string, chatId: string): Promise<void> {
  if (!isValidId(uid) || !isValidId(chatId)) return;
  const path = `users/${uid}/tutorChats/${chatId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'tutorChats', chatId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function importLocalTutorChatsToCloud(
  uid: string,
  localChats: TutorChatThread[],
  existingChatIds: Set<string>,
): Promise<number> {
  if (!isValidId(uid) || localChats.length === 0) return 0;
  let count = 0;
  const batch = writeBatch(db);
  for (const chat of localChats.slice(0, 30)) {
    if (!isValidId(chat.id) || existingChatIds.has(chat.id)) continue;
    const safeMessages = sanitizeTutorMessages(chat.messages);
    if (safeMessages.length === 0) continue;
    const payload: Record<string, unknown> = {
      ownerId: uid,
      title:
        clampString(chat.title || 'Conversa salva', VALIDATION_LIMITS.TUTOR_CHAT_TITLE_MAX) ||
        'Conversa salva',
      messages: safeMessages,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (chat.topicId && isValidId(chat.topicId)) payload.topicId = chat.topicId;
    if (chat.topicTitle && chat.topicTitle.trim()) {
      payload.topicTitle = clampString(
        chat.topicTitle,
        VALIDATION_LIMITS.TUTOR_CHAT_TOPIC_TITLE_MAX,
      );
    }
    batch.set(doc(db, 'users', uid, 'tutorChats', chat.id), payload);
    count += 1;
  }
  if (count > 0) {
    try {
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${uid}/tutorChatsBatch`);
    }
  }
  return count;
}

export async function deleteAllUserDataCloud(uid: string): Promise<void> {
  if (!isValidId(uid)) return;
  try {
    const progressSnap = await getDocs(
      query(
        collection(db, 'users', uid, 'topicProgress'),
        where('ownerId', '==', uid),
        limit(500),
      ),
    );
    const customSnap = await getDocs(
      query(
        collection(db, 'users', uid, 'customTopics'),
        where('ownerId', '==', uid),
        limit(500),
      ),
    );
    const chatsSnap = await getDocs(
      query(
        collection(db, 'users', uid, 'tutorChats'),
        where('ownerId', '==', uid),
        limit(200),
      ),
    );

    const refsToDelete = [
      ...progressSnap.docs.map((d) => d.ref),
      ...customSnap.docs.map((d) => d.ref),
      ...chatsSnap.docs.map((d) => d.ref),
    ];

    for (let i = 0; i < refsToDelete.length; i += 400) {
      const batch = writeBatch(db);
      refsToDelete.slice(i, i + 400).forEach((ref) => batch.delete(ref));
      await batch.commit();
    }

    await deleteDoc(doc(db, 'users', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `users/${uid}`);
  }
}

export function generateCustomTopicId(): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `custom-${Date.now()}-${rand}`;
}

export function generateTutorChatId(): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `chat-${Date.now()}-${rand}`;
}
