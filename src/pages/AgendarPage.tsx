import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsappUrl, CLINIC_INFO, TREATMENTS } from '../data/clinic';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const SHIFTS = [
  'Manhã (8h às 12h)',
  'Tarde (13h às 17h)',
  'Final do dia (17h às 19h)',
  'Sábado pela manhã',
];

export function AgendarPage() {
  useDocumentTitle(
    'Agendar Avaliação | Clínica Lumina Odonto',
    'Solicite sua avaliação digital na Clínica Lumina Odonto na Savassi, Belo Horizonte, escolhendo tratamento e turno de preferência.'
  );

  const [searchParams] = useSearchParams();
  const initialTreatment = searchParams.get('tratamento') ?? 'Avaliação clínica e escaneamento 3D';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [treatment, setTreatment] = useState(initialTreatment);
  const [shift, setShift] = useState(SHIFTS[0]);
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const treatmentOptions = [
    'Avaliação clínica e escaneamento 3D',
    ...TREATMENTS.map((item) => item.name),
  ];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (honeypot.trim() !== '') return;

    if (name.trim().length < 3) {
      setError('Informe seu nome completo para registrarmos a solicitação.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Informe um telefone ou WhatsApp com DDD válido.');
      return;
    }
    setError('');
    setSubmitted(true);
  }

  const whatsappSummary = buildWhatsappUrl(
    `Olá, sou ${name || 'paciente'} e gostaria de confirmar uma avaliação na Clínica Lumina.\nTratamento de interesse: ${treatment}\nTurno preferido: ${shift}${
      notes.trim() ? `\nObservação: ${notes.trim()}` : ''
    }`
  );

  return (
    <section className="mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-20">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5 space-y-6">
          <h1 className="font-display text-4xl font-semibold text-slate-deep">
            Agende sua avaliação digital
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-slate-muted">
            Preencha sua preferência de tratamento e período. Nossa recepção
            retorna pelo WhatsApp ou telefone com as opções de horário
            disponíveis na semana.
          </p>

          <div className="rounded-2xl bg-mineral/70 border border-ice-line p-6 space-y-4 text-sm text-slate-muted">
            <div>
              <p className="font-semibold text-slate-deep">Endereço</p>
              <p>{CLINIC_INFO.address}</p>
              <p>{CLINIC_INFO.neighborhood}</p>
            </div>
            <div>
              <p className="font-semibold text-slate-deep">Horário de atendimento</p>
              <p>{CLINIC_INFO.hoursWeekday}</p>
              <p>{CLINIC_INFO.hoursSaturday}</p>
            </div>
            <div className="pt-2 border-t border-ice-line flex flex-col gap-2">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 font-semibold text-eucalyptus hover:text-eucalyptus-dark"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {CLINIC_INFO.phoneDisplay}
              </a>
              <a
                href={buildWhatsappUrl('Olá, gostaria de falar com a recepção da Clínica Lumina.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-eucalyptus hover:text-eucalyptus-dark"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Atendimento direto pelo WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="rounded-2xl bg-surface border border-ice-line p-8 sm:p-10 space-y-6">
              <div className="flex items-center gap-3 text-eucalyptus">
                <CheckCircle2 className="h-7 w-7 shrink-0" aria-hidden="true" />
                <h2 className="font-display text-2xl font-semibold text-slate-deep">
                  Solicitação registrada
                </h2>
              </div>
              <p className="text-base text-slate-muted leading-relaxed">
                Recebemos seus dados para <strong className="text-slate-deep">{treatment}</strong>{' '}
                no período <strong className="text-slate-deep">{shift}</strong>. Caso queira
                agilizar a confirmação, envie o resumo pronto para a nossa
                recepção pelo WhatsApp.
              </p>
              <dl className="rounded-xl bg-porcelain border border-ice-line p-5 grid gap-3 sm:grid-cols-2 text-sm">
                <div>
                  <dt className="text-slate-muted">Paciente</dt>
                  <dd className="font-semibold text-slate-deep">{name}</dd>
                </div>
                <div>
                  <dt className="text-slate-muted">Contato</dt>
                  <dd className="font-semibold text-slate-deep">{phone}</dd>
                </div>
              </dl>
              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href={whatsappSummary}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-eucalyptus px-5 py-3 text-sm font-semibold text-white hover:bg-eucalyptus-dark transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Confirmar agora no WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setPhone('');
                    setEmail('');
                    setNotes('');
                  }}
                  className="rounded-lg border border-ice-line px-5 py-3 text-sm font-semibold text-slate-deep hover:border-eucalyptus/50"
                >
                  Enviar nova solicitação
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-surface border border-ice-line p-7 sm:p-10 space-y-6"
            >
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Não preencha este campo</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="nome"
                    className="block text-sm font-semibold text-slate-deep mb-1.5"
                  >
                    Nome completo
                  </label>
                  <input
                    id="nome"
                    name="nome"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Ex.: Mariana Alves"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-ice-line bg-porcelain px-4 py-3 text-base text-slate-deep placeholder:text-slate-muted/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="telefone"
                    className="block text-sm font-semibold text-slate-deep mb-1.5"
                  >
                    WhatsApp ou telefone
                  </label>
                  <input
                    id="telefone"
                    name="telefone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="(31) 99999-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-lg border border-ice-line bg-porcelain px-4 py-3 text-base text-slate-deep placeholder:text-slate-muted/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-slate-deep mb-1.5"
                  >
                    E-mail (opcional)
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="mariana@exemplo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-ice-line bg-porcelain px-4 py-3 text-base text-slate-deep placeholder:text-slate-muted/60"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="tratamento"
                    className="block text-sm font-semibold text-slate-deep mb-1.5"
                  >
                    Motivo da consulta
                  </label>
                  <select
                    id="tratamento"
                    name="tratamento"
                    value={treatment}
                    onChange={(e) => setTreatment(e.target.value)}
                    className="w-full rounded-lg border border-ice-line bg-porcelain px-4 py-3 text-base text-slate-deep"
                  >
                    {treatmentOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <fieldset className="sm:col-span-2">
                  <legend className="text-sm font-semibold text-slate-deep mb-2">
                    Período de preferência
                  </legend>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {SHIFTS.map((item) => {
                      const selected = shift === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setShift(item)}
                          aria-pressed={selected}
                          className={`rounded-lg border px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                            selected
                              ? 'border-eucalyptus bg-eucalyptus-soft text-eucalyptus'
                              : 'border-ice-line bg-porcelain text-slate-muted hover:text-slate-deep'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="observacoes"
                    className="block text-sm font-semibold text-slate-deep mb-1.5"
                  >
                    Observações ou sensibilidade (opcional)
                  </label>
                  <textarea
                    id="observacoes"
                    name="observacoes"
                    rows={3}
                    placeholder="Conte se já possui exames recentes ou alguma preferência de dia da semana."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full rounded-lg border border-ice-line bg-porcelain px-4 py-3 text-base text-slate-deep placeholder:text-slate-muted/60"
                  />
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm font-medium text-red-800"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto rounded-lg bg-eucalyptus px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-eucalyptus-dark"
              >
                Solicitar agendamento
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
