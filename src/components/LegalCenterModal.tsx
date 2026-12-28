import { useState } from 'react';
import {
  Bot,
  Cookie,
  FileText,
  Scale,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';

export type LegalTabId =
  | 'termos'
  | 'privacidade'
  | 'menores'
  | 'ia'
  | 'cookies'
  | 'autoral';

export const CURRENT_TERMS_VERSION = '2026-12';
export const LEGAL_LAST_UPDATED = '27 de dezembro de 2026';

interface LegalCenterModalProps {
  isOpen: boolean;
  initialTab?: LegalTabId;
  onClose: () => void;
  onResetCookieNotice?: () => void;
}

const LEGAL_TABS: { id: LegalTabId; label: string; shortLabel: string; icon: typeof FileText }[] = [
  { id: 'termos', label: 'Termos de Uso', shortLabel: 'Termos', icon: FileText },
  { id: 'privacidade', label: 'Privacidade (LGPD)', shortLabel: 'LGPD', icon: ShieldCheck },
  { id: 'menores', label: 'Crianças e Adolescentes', shortLabel: 'Menores', icon: Users },
  { id: 'ia', label: 'Uso da IA', shortLabel: 'IA', icon: Bot },
  { id: 'cookies', label: 'Cookies e Dados Locais', shortLabel: 'Cookies', icon: Cookie },
  { id: 'autoral', label: 'Direitos Autorais e MEC', shortLabel: 'Autoral', icon: Scale },
];

export function LegalCenterModal({
  isOpen,
  initialTab = 'termos',
  onClose,
  onResetCookieNotice,
}: LegalCenterModalProps) {
  const [activeTab, setActiveTab] = useState<LegalTabId>(initialTab);
  const [prevInitial, setPrevInitial] = useState<LegalTabId>(initialTab);
  const [prevOpen, setPrevOpen] = useState<boolean>(isOpen);

  // Sync tab when reopened with a different initialTab
  if (isOpen && (!prevOpen || initialTab !== prevInitial)) {
    setActiveTab(initialTab);
    setPrevInitial(initialTab);
    setPrevOpen(true);
  } else if (!isOpen && prevOpen) {
    setPrevOpen(false);
  }

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-slate-950/65 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div className="animate-modal-enter w-full max-w-4xl max-h-[92vh] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-500 shrink-0" />

        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <h2
              id="legal-modal-title"
              className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-50 truncate"
            >
              Central Legal, Termos e Privacidade
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Acervo BNCC · Versão {CURRENT_TERMS_VERSION} · Última atualização: {LEGAL_LAST_UPDATED}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar central legal"
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-4 sm:px-6 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 overflow-x-auto shrink-0">
          <div className="flex items-center gap-1.5 min-w-max">
            {LEGAL_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-blue-700 border-blue-700 text-white'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-400'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="sm:hidden">{tab.shortLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {/* Honest legal template notice */}
          <div className="rounded-xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/80 dark:bg-amber-950/30 px-4 py-3 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
            <strong>Aviso importante:</strong> este documento foi estruturado com base nas boas práticas da legislação brasileira (LGPD — Lei nº 13.709/2018, Marco Civil da Internet — Lei nº 12.965/2014 e ECA — Lei nº 8.069/1990). Caso o site seja publicado comercialmente ou aberto ao grande público, preencha os dados reais do responsável/DPO e solicite revisão por um(a) advogado(a) habilitado(a).
          </div>

          {activeTab === 'termos' && (
            <div className="space-y-5">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                1. Termos de Uso
              </h3>

              <section className="space-y-2">
                <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                  1.1 Objeto e Aceitação
                </h4>
                <p>
                  O <strong>Acervo BNCC</strong> é uma plataforma educacional de apoio aos estudos e organização pessoal voltada a conteúdos do 6º ano do Ensino Fundamental à 3ª série do Ensino Médio. Ao acessar ou criar uma conta, você declara ter lido e concordado com estes Termos de Uso e com a Política de Privacidade.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                  1.2 Cadastro e Segurança da Conta
                </h4>
                <p>
                  Você pode utilizar o site localmente (sem login) ou criar uma conta pessoal com e-mail/senha ou conta Google para sincronizar seu progresso e anotações. O usuário é responsável por manter a confidencialidade de suas credenciais e informar dados verdadeiros e adequados ao uso escolar.
                </p>
                <p>
                  Para menores de 18 anos, aplicam-se as regras específicas da aba <strong>Crianças e Adolescentes</strong> (incluindo autorização obrigatória dos pais ou responsável legal para menores de 12 anos).
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                  1.3 Condutas Proibidas
                </h4>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Publicar, arquivar ou enviar conteúdo ilegal, ofensivo, discriminatório, pornográfico, violento ou que viole direitos de terceiros;</li>
                  <li>Armazenar dados pessoais sensíveis de terceiros (ex.: CPF, documentos, prontuários ou imagens sem autorização);</li>
                  <li>Tentar invadir, sobrecarregar, fazer engenharia reversa ou burlar as regras de segurança da plataforma ou do banco de dados;</li>
                  <li>Usar a plataforma ou o Tutor IA para fraudes acadêmicas, geração de desinformação ou atividades ilícitas.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                  1.4 Caráter Complementar e Limitação de Responsabilidade
                </h4>
                <p>
                  Os textos, mapas mentais, resumos e respostas do Tutor IA têm caráter estritamente <strong>educacional e complementar</strong>. Não substituem aulas, professores, livros didáticos adotados pela escola, orientações oficiais do MEC/INEP nem aconselhamento profissional (médico, jurídico ou psicológico).
                </p>
                <p>
                  O serviço é fornecido &ldquo;como está&rdquo;, sujeito a manutenções, atualizações curriculares e eventuais indisponibilidades temporárias de serviços de terceiros (hospedagem, autenticação ou API de IA).
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                  1.5 Alterações, Encerramento e Legislação Aplicável
                </h4>
                <p>
                  Estes termos podem ser atualizados periodicamente, com alteração da versão e da data no topo desta janela. O usuário pode encerrar sua conta e excluir todos os dados a qualquer momento em <strong>Meu Arquivo → Privacidade, LGPD e Dados</strong>.
                </p>
                <p>
                  Aplica-se a legislação da República Federativa do Brasil, especialmente o Código Civil, o Marco Civil da Internet (Lei nº 12.965/2014), o ECA (Lei nº 8.069/1990) e a LGPD (Lei nº 13.709/2018).
                </p>
              </section>
            </div>
          )}

          {activeTab === 'privacidade' && (
            <div className="space-y-5">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                2. Política de Privacidade (LGPD — Lei nº 13.709/2018)
              </h3>

              <section className="space-y-2">
                <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                  2.1 Quais Dados Coletamos (Princípio da Minimização)
                </h4>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong>Dados de autenticação (quando você cria conta):</strong> endereço de e-mail e identificador único (UID) gerenciados diretamente pelo <em>Google Firebase Authentication</em>. Seu e-mail <strong>não</strong> é salvo nas coleções de conteúdo do banco de dados.
                  </li>
                  <li>
                    <strong>Perfil de estudante (opcional/editável):</strong> nome de exibição, idade (opcional), ano/série escolar, nome da escola (opcional) e objetivo de estudo (opcional).
                  </li>
                  <li>
                    <strong>Registro de estudos:</strong> status de capítulos, atos concluídos, favoritos, anotações pessoais e tópicos personalizados criados por você.
                  </li>
                  <li>
                    <strong>Consentimento legal:</strong> versão dos termos aceita, data/hora do aceite e confirmação de consentimento de responsável (quando aplicável).
                  </li>
                  <li>
                    <strong>Perguntas ao Tutor IA:</strong> enviadas sob demanda ao servidor para processamento via API Google Gemini. Nosso servidor não mantém histórico próprio das conversas no banco de dados.
                  </li>
                </ul>
              </section>

              <section className="space-y-2">
                <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                  2.2 Finalidade e Base Legal
                </h4>
                <p>
                  Os dados são tratados exclusivamente para: (a) autenticar o usuário e sincronizar seu progresso entre dispositivos (<em>execução de contrato/serviço</em>, Art. 7º, V); (b) personalizar explicações educacionais por faixa etária e série mediante seu consentimento (Art. 7º, I e Art. 14); e (c) garantir segurança e prevenção a abusos. <strong>Não vendemos dados</strong> e <strong>não exibimos anúncios direcionados</strong>.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                  2.3 Compartilhamento e Transferência Internacional
                </h4>
                <p>
                  Para funcionar, o site utiliza infraestrutura de nuvem da Google (<em>Firebase Authentication</em>, <em>Cloud Firestore</em> e <em>API Gemini</em>), cujos servidores podem estar localizados fora do Brasil, sob salvaguardas técnicas e contratuais compatíveis com o Art. 33 da LGPD.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                  2.4 Seus Direitos (Art. 18 da LGPD)
                </h4>
                <p>
                  Você pode exercer seus direitos diretamente dentro do site em <strong>Meu Arquivo</strong>:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Acesso e Correção:</strong> visualizar e editar seus dados de perfil, anotações e conteúdos;</li>
                  <li><strong>Portabilidade (Exportação):</strong> baixar todos os seus registros em formato JSON;</li>
                  <li><strong>Eliminação (Exclusão):</strong> apagar permanentemente sua conta, perfil, anotações e conteúdos na nuvem e no navegador;</li>
                  <li><strong>Revogação do Consentimento:</strong> interromper o uso ou excluir a conta a qualquer momento.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                  2.5 Controlador e Canal do Encarregado (DPO)
                </h4>
                <p>
                  Antes de disponibilizar o site para terceiros ou fins comerciais, insira aqui a identificação do responsável legal (nome/razão social, CPF/CNPJ se aplicável) e o e-mail de contato para solicitações LGPD:
                </p>
                <div className="rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 font-mono text-xs text-slate-700 dark:text-slate-300">
                  Responsável / Controlador: [Nome do responsável ou instituição]
                  <br />
                  E-mail de privacidade (DPO): [contato-privacidade@seudominio.com.br]
                </div>
              </section>
            </div>
          )}

          {activeTab === 'menores' && (
            <div className="space-y-5">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                3. Proteção de Crianças e Adolescentes (Art. 14 da LGPD e ECA)
              </h3>
              <p>
                Como o currículo da BNCC do 6º ano do Ensino Fundamental à 3ª série do Ensino Médio abrange estudantes de aproximadamente 11 a 18 anos, adotamos medidas reforçadas de proteção ao melhor interesse de crianças e adolescentes:
              </p>

              <section className="space-y-2">
                <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                  3.1 Menores de 12 anos (Crianças)
                </h4>
                <p>
                  Em conformidade com o <strong>Art. 14, §1º da LGPD</strong>, o tratamento de dados pessoais de crianças (menores de 12 anos) exige <strong>consentimento específico e em destaque dado por pelo menos um dos pais ou pelo responsável legal</strong>. Durante o cadastro, quando uma idade inferior a 18 anos é informada, o sistema exige confirmação expressa de ciência e autorização do responsável.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                  3.2 Adolescentes (12 a 17 anos)
                </h4>
                <p>
                  Recomendamos que pais ou responsáveis acompanhem o uso da plataforma e do Tutor IA, orientando o estudante a não compartilhar dados pessoais sensíveis em anotações ou perguntas.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                  3.3 Medidas de Proteção Ativas
                </h4>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Não há perfil público, feed social, ranking público entre estudantes ou chat aberto com desconhecidos;</li>
                  <li>Cada conta é isolada por regras de segurança no banco de dados (somente o próprio usuário acessa seus registros);</li>
                  <li>Não há coleta de localização GPS, câmera, microfone, biometria ou contatos;</li>
                  <li>Não há publicidade comportamental ou gamificação predatória condicionada ao fornecimento de dados.</li>
                </ul>
              </section>
            </div>
          )}

          {activeTab === 'ia' && (
            <div className="space-y-5">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                4. Transparência e Regras de Uso do Tutor IA
              </h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Tecnologia utilizada:</strong> o Tutor IA funciona por meio da API do <em>Google Gemini</em> processada no servidor seguro da aplicação (nenhuma chave privada é exposta no navegador).
                </li>
                <li>
                  <strong>Possibilidade de erros:</strong> modelos de inteligência artificial podem gerar informações imprecisas, desatualizadas ou incompletas (&ldquo;alucinações&rdquo;). Sempre confira datas, fórmulas e conceitos com seus livros didáticos, professores ou fontes oficiais.
                </li>
                <li>
                  <strong>Não envie dados pessoais:</strong> nunca digite no chat nome completo de terceiros, CPF, RG, endereço, telefone, senhas, fotos, informações de saúde ou qualquer dado sigiloso.
                </li>
                <li>
                  <strong>Sem armazenamento permanente no servidor:</strong> nosso servidor configura as interações sem retenção própria de histórico (`store: false`). Ao fechar ou limpar o chat, a conversa desaparece da sua tela.
                </li>
                <li>
                  <strong>Uso ético nos estudos:</strong> o Tutor IA existe para explicar, tirar dúvidas e criar exercícios de revisão — não deve ser usado para fraudar avaliações ou substituir seu aprendizado crítico.
                </li>
              </ul>
            </div>
          )}

          {activeTab === 'cookies' && (
            <div className="space-y-5">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                5. Cookies e Armazenamento Local
              </h3>
              <p>
                Utilizamos apenas recursos técnicos estritamente necessários para que o site funcione no seu computador, notebook ou celular Android. <strong>Não usamos cookies de publicidade, marketing ou rastreamento entre sites.</strong>
              </p>

              <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 dark:bg-slate-950 text-slate-700 dark:text-slate-300">
                    <tr>
                      <th className="px-3.5 py-2.5 font-semibold">Chave / Tecnologia</th>
                      <th className="px-3.5 py-2.5 font-semibold">Finalidade</th>
                      <th className="px-3.5 py-2.5 font-semibold">Tipo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    <tr>
                      <td className="px-3.5 py-2.5 font-mono">acervo_bncc_theme</td>
                      <td className="px-3.5 py-2.5">Salvar preferência de tema claro ou escuro.</td>
                      <td className="px-3.5 py-2.5">Essencial</td>
                    </tr>
                    <tr>
                      <td className="px-3.5 py-2.5 font-mono">acervo_bncc_local_*</td>
                      <td className="px-3.5 py-2.5">Guardar progresso, perfil, anotações e conteúdos locais quando sem login.</td>
                      <td className="px-3.5 py-2.5">Funcional</td>
                    </tr>
                    <tr>
                      <td className="px-3.5 py-2.5 font-mono">acervo_bncc_cookie_notice_v1</td>
                      <td className="px-3.5 py-2.5">Registrar que você já visualizou e aceitou o aviso de privacidade/cookies.</td>
                      <td className="px-3.5 py-2.5">Essencial</td>
                    </tr>
                    <tr>
                      <td className="px-3.5 py-2.5 font-mono">Firebase Auth Storage</td>
                      <td className="px-3.5 py-2.5">Manter sua sessão conectada com segurança entre recarregamentos.</td>
                      <td className="px-3.5 py-2.5">Essencial</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {onResetCookieNotice && (
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      onResetCookieNotice();
                      onClose();
                    }}
                    className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    Reexibir aviso de privacidade e cookies
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'autoral' && (
            <div className="space-y-5">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                6. Direitos Autorais e Aviso de Não Afiliação Governamental
              </h3>

              <section className="space-y-2">
                <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                  6.1 Independência em Relação ao MEC e ao Governo Federal
                </h4>
                <p>
                  O <strong>Acervo BNCC</strong> é um projeto educacional <strong>independente e privado</strong>. Não é afiliado, mantido, patrocinado, endossado ou homologado pelo Ministério da Educação (MEC), pelo INEP, pelo Governo Federal ou por qualquer secretaria estadual ou municipal de educação.
                </p>
                <p>
                  Os códigos e competências da <em>Base Nacional Comum Curricular (BNCC)</em> são utilizados exclusivamente como referência pedagógica pública. Para consultar o documento oficial integral, acesse o portal do Ministério da Educação (<span className="font-mono text-xs">basenacionalcomum.mec.gov.br</span>).
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                  6.2 Conteúdo do Aluno e Propriedade Intelectual
                </h4>
                <p>
                  As anotações pessoais e os conteúdos personalizados criados por você pertencem a você. Os resumos didáticos e a estrutura da interface são oferecidos para uso pessoal e estudantil, sendo vedada a reprodução comercial não autorizada. Caso identifique algum material que entenda violar direitos autorais de terceiros, utilize o canal de contato do responsável indicado na aba <strong>Privacidade (LGPD)</strong> para solicitação de revisão ou remoção imediata (procedimento de boa-fé).
                </p>
              </section>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-6 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex items-center justify-between gap-3 shrink-0">
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Referências: LGPD (13.709/18) · Marco Civil (12.965/14) · ECA (8.069/90)
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors shrink-0"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
