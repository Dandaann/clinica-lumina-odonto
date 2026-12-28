import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Página não encontrada | Clínica Lumina Odonto');

  return (
    <section className="mx-auto max-w-2xl px-6 py-24 text-center space-y-5">
      <p className="text-sm font-semibold text-eucalyptus">Erro 404</p>
      <h1 className="font-display text-4xl font-semibold text-slate-deep">
        Esta página não foi encontrada
      </h1>
      <p className="text-base text-slate-muted">
        O endereço acessado pode ter sido alterado. Volte para a página inicial
        para explorar nossos tratamentos ou solicitar um agendamento.
      </p>
      <div className="pt-2">
        <Link
          to="/"
          className="inline-block rounded-lg bg-eucalyptus px-6 py-3 text-sm font-semibold text-white hover:bg-eucalyptus-dark transition-colors"
        >
          Voltar para o início
        </Link>
      </div>
    </section>
  );
}
