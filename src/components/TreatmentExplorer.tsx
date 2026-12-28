import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ShieldCheck, Sparkles } from 'lucide-react';
import { TREATMENTS } from '../data/clinic';

export function TreatmentExplorer() {
  const featured = TREATMENTS.filter((item) => item.featured);
  const [selectedId, setSelectedId] = useState(featured[0].id);
  const active = featured.find((item) => item.id === selectedId) ?? featured[0];

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      <div
        role="tablist"
        aria-label="Especialidades principais"
        className="lg:col-span-5 divide-y divide-ice-line border-y border-ice-line"
      >
        {featured.map((treatment) => {
          const isSelected = treatment.id === active.id;
          return (
            <button
              key={treatment.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`painel-${treatment.id}`}
              id={`tab-${treatment.id}`}
              onClick={() => setSelectedId(treatment.id)}
              className={`w-full text-left px-4 py-5 transition-colors flex flex-col gap-1.5 ${
                isSelected
                  ? 'bg-surface border-l-3 border-l-eucalyptus'
                  : 'hover:bg-mineral/70 border-l-3 border-l-transparent'
              }`}
            >
              <span className="text-xs font-medium text-eucalyptus">
                {treatment.category}
              </span>
              <span
                className={`font-display text-lg font-semibold ${
                  isSelected ? 'text-slate-deep' : 'text-slate-deep/80'
                }`}
              >
                {treatment.name}
              </span>
              <span className="text-sm text-slate-muted line-clamp-2">
                {treatment.summary}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`painel-${active.id}`}
        aria-labelledby={`tab-${active.id}`}
        className="lg:col-span-7 rounded-2xl bg-surface border border-ice-line p-7 sm:p-9"
      >
        <p className="text-sm font-medium text-eucalyptus">{active.category}</p>
        <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-slate-deep">
          {active.name}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-slate-muted max-w-2xl">
          {active.details}
        </p>

        <dl className="mt-7 grid gap-5 sm:grid-cols-3 border-t border-ice-line pt-6">
          <div className="space-y-1.5">
            <dt className="flex items-center gap-2 text-xs font-semibold text-slate-deep">
              <Clock className="h-4 w-4 text-eucalyptus" aria-hidden="true" />
              Tempo estimado
            </dt>
            <dd className="text-sm text-slate-muted leading-snug">{active.sessions}</dd>
          </div>
          <div className="space-y-1.5">
            <dt className="flex items-center gap-2 text-xs font-semibold text-slate-deep">
              <Sparkles className="h-4 w-4 text-eucalyptus" aria-hidden="true" />
              Tecnologia clínica
            </dt>
            <dd className="text-sm text-slate-muted leading-snug">{active.technology}</dd>
          </div>
          <div className="space-y-1.5">
            <dt className="flex items-center gap-2 text-xs font-semibold text-slate-deep">
              <ShieldCheck className="h-4 w-4 text-eucalyptus" aria-hidden="true" />
              Conforto
            </dt>
            <dd className="text-sm text-slate-muted leading-snug">{active.comfort}</dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            to={`/agendar?tratamento=${encodeURIComponent(active.name)}`}
            className="rounded-lg bg-eucalyptus px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-eucalyptus-dark"
          >
            Agendar avaliação para este tratamento
          </Link>
          <Link
            to="/tratamentos"
            className="text-sm font-semibold text-eucalyptus hover:text-eucalyptus-dark transition-colors"
          >
            Ver lista completa de tratamentos
          </Link>
        </div>
      </div>
    </div>
  );
}
