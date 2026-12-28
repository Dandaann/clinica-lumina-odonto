import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { buildWhatsappUrl, CLINIC_INFO } from '../data/clinic';

const NAV_ITEMS = [
  { to: '/', label: 'Início' },
  { to: '/tratamentos', label: 'Tratamentos' },
  { to: '/clinica', label: 'A Clínica' },
  { to: '/agendar', label: 'Agendar' },
];

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0 });
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <div className="min-h-screen flex flex-col bg-porcelain text-slate-deep">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-eucalyptus focus:px-4 focus:py-2 focus:text-white"
      >
        Ir para o conteúdo principal
      </a>

      <header
        className={`sticky top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-porcelain/95 backdrop-blur-md border-b border-ice-line'
            : 'bg-porcelain border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
          <Link to="/" className="flex items-center gap-3 group">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-eucalyptus text-white font-display font-semibold text-base">
              L
            </span>
            <div className="leading-tight">
              <span className="block font-display text-base font-semibold tracking-tight text-slate-deep">
                Clínica Lumina
              </span>
              <span className="block text-xs text-slate-muted">
                Odontologia Digital
              </span>
            </div>
          </Link>

          <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'text-eucalyptus'
                      : 'text-slate-muted hover:text-slate-deep'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-muted hover:text-slate-deep transition-colors"
            >
              <Phone className="h-4 w-4 text-eucalyptus" aria-hidden="true" />
              <span>{CLINIC_INFO.phoneDisplay}</span>
            </a>
            <Link
              to="/agendar"
              className="rounded-lg bg-eucalyptus px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-eucalyptus-dark"
            >
              Agendar avaliação
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ice-line text-slate-deep md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <div
            id="menu-mobile"
            className="border-t border-ice-line bg-surface px-6 py-5 md:hidden"
          >
            <nav aria-label="Navegação mobile" className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-base font-medium ${
                      isActive
                        ? 'bg-eucalyptus-soft text-eucalyptus'
                        : 'text-slate-deep hover:bg-mineral'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-3 pt-4 border-t border-ice-line flex flex-col gap-3">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-3 py-1 text-sm font-medium text-slate-muted"
                >
                  <Phone className="h-4 w-4 text-eucalyptus" aria-hidden="true" />
                  {CLINIC_INFO.phoneDisplay}
                </a>
                <Link
                  to="/agendar"
                  className="rounded-lg bg-eucalyptus px-4 py-3 text-center text-sm font-semibold text-white"
                >
                  Agendar avaliação digital
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main id="conteudo-principal" className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-ice-line bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-eucalyptus text-white font-display font-semibold text-sm">
                  L
                </span>
                <span className="font-display text-base font-semibold text-slate-deep">
                  {CLINIC_INFO.fullName}
                </span>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-slate-muted">
                Odontologia digital, estética cerâmica conservadora e ortodontia
                transparente em um ambiente planejado para tranquilidade clínica.
              </p>
              <p className="text-xs text-slate-muted">
                Responsável técnica: Dra. Camila Peixoto, CRO-MG 48.210. {CLINIC_INFO.epao}.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h2 className="font-display text-sm font-semibold text-slate-deep">
                Navegação
              </h2>
              <ul className="space-y-2 text-sm text-slate-muted">
                <li>
                  <Link to="/tratamentos" className="hover:text-eucalyptus transition-colors">
                    Tratamentos clínicos
                  </Link>
                </li>
                <li>
                  <Link to="/clinica" className="hover:text-eucalyptus transition-colors">
                    Estrutura e corpo clínico
                  </Link>
                </li>
                <li>
                  <Link to="/agendar" className="hover:text-eucalyptus transition-colors">
                    Solicitar agendamento
                  </Link>
                </li>
                <li>
                  <Link to="/privacidade" className="hover:text-eucalyptus transition-colors">
                    Política de privacidade
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h2 className="font-display text-sm font-semibold text-slate-deep">
                Atendimento na Savassi
              </h2>
              <address className="not-italic space-y-1.5 text-sm text-slate-muted">
                <p>{CLINIC_INFO.address}</p>
                <p>{CLINIC_INFO.neighborhood}</p>
                <p className="pt-1">{CLINIC_INFO.hoursWeekday}</p>
                <p>{CLINIC_INFO.hoursSaturday}</p>
              </address>
              <div className="pt-2 flex flex-wrap gap-4 text-sm font-medium">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="text-eucalyptus hover:text-eucalyptus-dark"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
                <a
                  href={buildWhatsappUrl('Olá, gostaria de agendar uma avaliação na Clínica Lumina.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-eucalyptus hover:text-eucalyptus-dark"
                >
                  WhatsApp da recepção
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-ice-line flex flex-col gap-2 text-xs text-slate-muted sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Clínica Lumina Odonto. Projeto demonstrativo de portfólio.</p>
            <p>Desenvolvido por RaizDigital</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
