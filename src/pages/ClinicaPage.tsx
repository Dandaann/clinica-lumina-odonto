import { Link } from 'react-router-dom';
import { Clock, MapPin, Shield } from 'lucide-react';
import { assetUrl, CLINIC_INFO, CLINICIANS } from '../data/clinic';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const TECH_ITEMS = [
  {
    title: 'Escaneamento intraoral 3D',
    description:
      'Capta milhares de imagens por segundo para criar um modelo tridimensional fiel da arcada, eliminando moldagens desconfortáveis com massa.',
  },
  {
    title: 'Planejamento guiado por tomografia',
    description:
      'A integração entre scanner óptico e tomografia permite simular implantes e alinhadores antes de qualquer etapa clínica, aumentando a previsibilidade.',
  },
  {
    title: 'Anestesia computadorizada e biossegurança',
    description:
      'Controle eletrônico da velocidade anestésica combinado a central de esterilização monitorada biologicamente a cada ciclo de autoclave.',
  },
];

export function ClinicaPage() {
  useDocumentTitle(
    'A Clínica e Equipe | Clínica Lumina Odonto',
    'Conheça a estrutura tecnológica na Savassi e os especialistas da Clínica Lumina Odonto em Belo Horizonte.'
  );

  return (
    <>
      <section className="mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-5">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-slate-deep">
              Um espaço planejado para tornar a consulta tranquila
            </h1>
            <p className="text-lg leading-relaxed text-slate-muted">
              A Clínica Lumina nasceu com a proposta de oferecer atendimento
              odontológico de alto rigor técnico em um ambiente silencioso,
              iluminado por luz natural e sem a correria de clínicas de alto
              volume.
            </p>
            <p className="text-base leading-relaxed text-slate-muted">
              Cada horário é reservado com folga para conversa clínica,
              explicação visual em tela e execução cuidadosa.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-ice-line bg-mineral">
              <img
                src={assetUrl('images/suite-tech.jpg')}
                alt="Consultório odontológico digital da Clínica Lumina com iluminação natural"
                width={1000}
                height={750}
                className="w-full h-auto aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-ice-line bg-mineral/55 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-slate-deep mb-10">
            Infraestrutura digital e biossegurança
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {TECH_ITEMS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-surface border border-ice-line p-7 space-y-3"
              >
                <h3 className="font-display text-xl font-semibold text-slate-deep">
                  {item.title}
                </h3>
                <p className="text-base leading-relaxed text-slate-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-deep mb-12">
          Nossos especialistas
        </h2>
        <div className="space-y-10 divide-y divide-ice-line border-t border-ice-line">
          {CLINICIANS.map((person) => (
            <div key={person.cro} className="pt-10 grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-4 space-y-1">
                <p className="text-xs font-semibold text-eucalyptus">{person.cro}</p>
                <h3 className="font-display text-2xl font-semibold text-slate-deep">
                  {person.name}
                </h3>
                <p className="text-sm text-slate-muted">{person.role}</p>
              </div>
              <div className="lg:col-span-8 space-y-4">
                <p className="text-base leading-relaxed text-slate-muted max-w-2xl">
                  {person.bio}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {person.focus.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md bg-eucalyptus-soft px-3 py-1 text-xs font-semibold text-eucalyptus"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 lg:px-8">
        <div className="rounded-2xl bg-surface border border-ice-line p-8 sm:p-10 grid gap-8 md:grid-cols-3">
          <div className="space-y-2">
            <MapPin className="h-5 w-5 text-eucalyptus" aria-hidden="true" />
            <h3 className="font-display text-lg font-semibold text-slate-deep">
              Localização
            </h3>
            <p className="text-sm text-slate-muted">
              {CLINIC_INFO.address}
              <br />
              {CLINIC_INFO.neighborhood}
              <br />
              {CLINIC_INFO.parking}
            </p>
          </div>
          <div className="space-y-2">
            <Clock className="h-5 w-5 text-eucalyptus" aria-hidden="true" />
            <h3 className="font-display text-lg font-semibold text-slate-deep">
              Horários
            </h3>
            <p className="text-sm text-slate-muted">
              {CLINIC_INFO.hoursWeekday}
              <br />
              {CLINIC_INFO.hoursSaturday}
            </p>
          </div>
          <div className="space-y-3">
            <Shield className="h-5 w-5 text-eucalyptus" aria-hidden="true" />
            <h3 className="font-display text-lg font-semibold text-slate-deep">
              Primeira consulta
            </h3>
            <p className="text-sm text-slate-muted">
              Reserve online e receba confirmação da nossa equipe em até 2 horas úteis.
            </p>
            <Link
              to="/agendar"
              className="inline-block rounded-lg bg-eucalyptus px-4 py-2.5 text-sm font-semibold text-white hover:bg-eucalyptus-dark transition-colors"
            >
              Solicitar agendamento
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
