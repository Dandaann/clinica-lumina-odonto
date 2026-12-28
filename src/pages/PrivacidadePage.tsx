import { CLINIC_INFO } from '../data/clinic';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function PrivacidadePage() {
  useDocumentTitle(
    'Política de Privacidade | Clínica Lumina Odonto',
    'Informações sobre tratamento de dados pessoais e conformidade com a LGPD na Clínica Lumina Odonto.'
  );

  return (
    <article className="mx-auto max-w-3xl px-6 py-14 lg:px-8 lg:py-20 space-y-6">
      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-slate-deep">
        Política de Privacidade
      </h1>
      <p className="text-base leading-relaxed text-slate-muted">
        A {CLINIC_INFO.fullName} trata os dados pessoais informados neste site
        em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
      </p>
      <section className="space-y-2">
        <h2 className="font-display text-xl font-semibold text-slate-deep">
          Dados coletados e finalidade
        </h2>
        <p className="text-base leading-relaxed text-slate-muted">
          Nome, telefone, e-mail e informações opcionais preenchidas no formulário
          de agendamento são utilizados exclusivamente para retornar seu pedido
          de consulta e organizar o primeiro atendimento clínico.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-display text-xl font-semibold text-slate-deep">
          Compartilhamento e direitos do titular
        </h2>
        <p className="text-base leading-relaxed text-slate-muted">
          Seus dados não são comercializados nem compartilhados com terceiros
          para fins publicitários. Você pode solicitar confirmação, correção ou
          exclusão de dados pelo e-mail {CLINIC_INFO.email}.
        </p>
      </section>
      <p className="text-xs text-slate-muted pt-4 border-t border-ice-line">
        Observação: este é um site demonstrativo do portfólio da RaizDigital.
        Nenhum dado preenchido é armazenado em servidor externo.
      </p>
    </article>
  );
}
