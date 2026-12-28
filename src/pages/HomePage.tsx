import { Link } from 'react-router-dom';
import { CalendarCheck, Check, MapPin, MessageCircle } from 'lucide-react';
import {
  assetUrl,
  buildWhatsappUrl,
  CLINIC_INFO,
  CLINICIANS,
  JOURNEY_STEPS,
} from '../data/clinic';
import { TreatmentExplorer } from '../components/TreatmentExplorer';
import { FaqAccordion } from '../components/FaqAccordion';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function HomePage() {
  useDocumentTitle(
    'Clínica Lumina Odonto | Odontologia Digital e Estética na Savassi, BH',
    'Odontologia digital, lentes de porcelana conservadoras, alinhadores transparentes e implantes guiados na Savassi, Belo Horizonte.'
  );

  const leadClinician = CLINICIANS[0];
  const partnerClinicians = CLINICIANS.slice(1);

  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-10 pb-20 lg:px-8 lg:pt-16 lg:pb-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-6">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold leading-[1.08] text-slate-deep">
              Odontologia digital com precisão clínica e resultado natural
            </h1>
            <p className="text-lg leading-relaxed text-slate-muted max-w-xl">
              Na Savassi, em Belo Horizonte, unimos escaneamento 3D, planejamento
              digital do sorriso e protocolos minimamente invasivos para cuidar
              da sua saúde bucal sem pressa e sem desconforto.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/agendar"
                className="rounded-lg bg-eucalyptus px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-eucalyptus-dark"
              >
                Agendar avaliação digital
              </Link>
              <Link
                to="/tratamentos"
                className="rounded-lg border border-ice-line bg-surface px-6 py-3.5 text-sm font-semibold text-slate-deep transition-colors hover:border-eucalyptus/50 hover:text-eucalyptus"
              >
                Explorar tratamentos
              </Link>
            </div>

            <div className="pt-6 border-t border-ice-line flex flex-col gap-2 text-sm text-slate-muted sm:flex-row sm:items-center sm:gap-8">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-eucalyptus shrink-0" aria-hidden="true" />
                Savassi, Belo Horizonte
              </span>
              <span className="inline-flex items-center gap-2">
                <CalendarCheck className="h-4 w-4 text-eucalyptus shrink-0" aria-hidden="true" />
                Segunda a sábado com horário marcado
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[28px] bg-mineral border border-ice-line">
              <img
                src={assetUrl('images/hero-clinic.jpg')}
                alt="Recepção iluminada da Clínica Lumina com porcelanato claro, madeira natural e folhagens de eucalipto"
                width={1200}
                height={900}
                fetchPriority="high"
                className="w-full h-auto aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-ice-line bg-mineral/55 py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-deep">
              Especialidades pensadas para preservar a estrutura natural do dente
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-muted">
              Selecione um tratamento para ver como conduzimos o planejamento, o
              tempo médio de execução e o protocolo de conforto clínico.
            </p>
          </div>
          <TreatmentExplorer />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-deep">
              Como funciona sua jornada na clínica
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-slate-muted">
              Cada tratamento segue quatro etapas claras, para que você entenda
              o diagnóstico, visualize a proposta e decida com segurança antes
              de iniciar.
            </p>
            <div className="overflow-hidden rounded-2xl border border-ice-line bg-mineral">
              <img
                src={assetUrl('images/suite-tech.jpg')}
                alt="Sala clínica da Clínica Lumina com cadeira ergonômica branca, iluminação natural difusa e equipamento digital"
                width={1000}
                height={750}
                loading="lazy"
                className="w-full h-auto aspect-[4/3] object-cover"
              />
            </div>
          </div>

          <ol className="lg:col-span-7 space-y-6">
            {JOURNEY_STEPS.map((item) => (
              <li
                key={item.step}
                className="rounded-2xl bg-surface border border-ice-line p-6 sm:p-7 flex gap-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-eucalyptus-soft font-display text-base font-semibold text-eucalyptus">
                  {item.step}
                </span>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-slate-deep">
                      {item.title}
                    </h3>
                    <span className="text-xs font-medium text-eucalyptus">
                      {item.duration}
                    </span>
                  </div>
                  <p className="text-base leading-relaxed text-slate-muted">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-slate-deep text-porcelain py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-white/10">
              <img
                src={assetUrl('images/natural-smile.jpg')}
                alt="Paciente sorrindo de forma natural em iluminação suave de estúdio clínico"
                width={1000}
                height={750}
                loading="lazy"
                className="w-full h-auto aspect-[4/3] object-cover"
              />
            </div>
            <div className="lg:col-span-6 space-y-6">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                Estética que acompanha o seu rosto, nunca um molde padronizado
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-porcelain/80">
                Antes de alterar cor ou formato, estudamos proporção facial,
                dinâmica do sorriso e saúde gengival. O objetivo é que o
                resultado passe despercebido como procedimento e chame atenção
                apenas pela harmonia.
              </p>
              <ul className="space-y-3 pt-2">
                {[
                  'Ensaio restaurador em boca para aprovar forma e comprimento antes da cerâmica final',
                  'Seleção de cor sob luz natural calibrada para manter translucidez nas bordas',
                  'Consultas individuais sem sala de espera cheia e com total pontualidade',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-porcelain/90">
                    <Check className="h-5 w-5 shrink-0 text-[#86CBC7] mt-0.5" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-12">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-deep">
              Corpo clínico integrado
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-muted">
              Especialistas em dentística, implantodontia e ortodontia digital
              discutem cada caso em conjunto na mesma unidade.
            </p>
          </div>
          <Link
            to="/clinica"
            className="text-sm font-semibold text-eucalyptus hover:text-eucalyptus-dark transition-colors"
          >
            Conhecer toda a estrutura da clínica
          </Link>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-ice-line bg-mineral">
            <img
              src={leadClinician.image}
              alt={`Retrato de ${leadClinician.name}, diretora clínica da Clínica Lumina`}
              width={800}
              height={1067}
              loading="lazy"
              className="w-full h-auto aspect-[3/4] object-cover object-top"
            />
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="pb-8 border-b border-ice-line">
              <p className="text-sm font-medium text-eucalyptus">{leadClinician.cro}</p>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-slate-deep">
                {leadClinician.name}
              </h3>
              <p className="mt-1 text-base font-medium text-slate-deep/85">
                {leadClinician.role}
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-muted max-w-2xl">
                {leadClinician.bio}
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              {partnerClinicians.map((clinician) => (
                <div key={clinician.cro} className="space-y-2">
                  <p className="text-xs font-medium text-eucalyptus">{clinician.cro}</p>
                  <h3 className="font-display text-xl font-semibold text-slate-deep">
                    {clinician.name}
                  </h3>
                  <p className="text-sm font-medium text-slate-deep/85">
                    {clinician.role}
                  </p>
                  <p className="text-sm leading-relaxed text-slate-muted pt-1">
                    {clinician.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-ice-line bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-deep">
              Dúvidas frequentes
            </h2>
            <p className="mt-3 text-base text-slate-muted">
              Respostas diretas sobre a avaliação inicial, reembolso e cuidados
              com sensibilidade.
            </p>
          </div>
          <FaqAccordion />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <div className="rounded-3xl bg-mineral border border-ice-line p-8 sm:p-12 lg:p-16 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-deep">
              Agende sua avaliação digital na Savassi
            </h2>
            <p className="text-base leading-relaxed text-slate-muted">
              Escolha o melhor período pela agenda online ou fale diretamente com
              a nossa recepção pelo WhatsApp. {CLINIC_INFO.parking}.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/agendar"
              className="rounded-lg bg-eucalyptus px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-eucalyptus-dark"
            >
              Escolher horário online
            </Link>
            <a
              href={buildWhatsappUrl('Olá, gostaria de agendar uma avaliação digital na Clínica Lumina.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-ice-line bg-surface px-6 py-3.5 text-sm font-semibold text-slate-deep transition-colors hover:border-eucalyptus/50 hover:text-eucalyptus"
            >
              <MessageCircle className="h-4 w-4 text-eucalyptus" aria-hidden="true" />
              Conversar no WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
