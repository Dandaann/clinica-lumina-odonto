import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TREATMENTS, type Treatment } from '../data/clinic';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const CATEGORIES: Array<'Todos' | Treatment['category']> = [
  'Todos',
  'Estética Dental',
  'Ortodontia Digital',
  'Reabilitação e Face',
];

export function TratamentosPage() {
  useDocumentTitle(
    'Tratamentos | Clínica Lumina Odonto',
    'Conheça os protocolos clínicos da Clínica Lumina: lentes em porcelana, alinhadores invisíveis, implantes guiados, clareamento e check-up digital.'
  );

  const [category, setCategory] = useState<'Todos' | Treatment['category']>('Todos');

  const visible =
    category === 'Todos'
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === category);

  return (
    <section className="mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-20">
      <div className="max-w-2xl space-y-4">
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-slate-deep">
          Tratamentos clínicos e estéticos
        </h1>
        <p className="text-lg leading-relaxed text-slate-muted">
          Todos os protocolos partem do diagnóstico digital em alta definição,
          equilibrando função mastigatória, durabilidade biológica e naturalidade.
        </p>
      </div>

      <div
        role="group"
        aria-label="Filtrar tratamentos por especialidade"
        className="mt-10 flex flex-wrap gap-2.5"
      >
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={active}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                active
                  ? 'bg-eucalyptus text-white'
                  : 'bg-surface border border-ice-line text-slate-muted hover:text-slate-deep hover:border-eucalyptus/40'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="mt-12 divide-y divide-ice-line border-y border-ice-line">
        {visible.map((item) => (
          <article
            key={item.id}
            className="py-10 grid gap-8 lg:grid-cols-12 lg:items-start"
          >
            <div className="lg:col-span-5 space-y-2">
              <p className="text-xs font-semibold text-eucalyptus">
                {item.category}
              </p>
              <h2 className="font-display text-2xl font-semibold text-slate-deep">
                {item.name}
              </h2>
              <p className="text-base text-slate-muted leading-relaxed">
                {item.summary}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-base leading-relaxed text-slate-deep/90 max-w-2xl">
                {item.details}
              </p>
              <dl className="grid gap-4 sm:grid-cols-3 rounded-xl bg-surface border border-ice-line p-5">
                <div>
                  <dt className="text-xs font-semibold text-slate-deep">Sessões</dt>
                  <dd className="mt-1 text-sm text-slate-muted">{item.sessions}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-slate-deep">Tecnologia</dt>
                  <dd className="mt-1 text-sm text-slate-muted">{item.technology}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-slate-deep">Conforto</dt>
                  <dd className="mt-1 text-sm text-slate-muted">{item.comfort}</dd>
                </div>
              </dl>
              <div>
                <Link
                  to={`/agendar?tratamento=${encodeURIComponent(item.name)}`}
                  className="inline-block rounded-lg bg-eucalyptus px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-eucalyptus-dark"
                >
                  Solicitar avaliação para este tratamento
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
