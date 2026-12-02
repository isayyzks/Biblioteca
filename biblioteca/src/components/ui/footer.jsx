export default function Footer() {
  return (
    <footer className="mt-10 border-t border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-6 text-sm text-slate-600 sm:flex-row sm:justify-between dark:text-slate-400">
        <div>
          <p className="font-semibold text-slate-900 dark:text-slate-100">Horário de funcionamento</p>
          <p>Segunda a sexta, 8h às 18h</p>
          <p>Sábado, 8h às 12h</p>
        </div>
        <div>
          <p className="font-semibold text-slate-900 dark:text-slate-100">Links</p>
          <ul>
            <li><a href="#catalogo" className="hover:underline focus:underline focus:outline-none">Catálogo</a></li>
            <li><a href="#reserva" className="hover:underline focus:underline focus:outline-none">Reservas</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}