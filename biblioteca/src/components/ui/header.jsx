export default function Header({ totalEmprestimos }) {
  return (
    <header className="border-b border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            Biblioteca Digital
          </h1>
          <p className="hidden text-sm text-slate-500 sm:inline dark:text-slate-400">
            Encontre, empreste e reserve seus livros
          </p>
        </div>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100">
          {`Empréstimos (${totalEmprestimos})`}
        </span>
      </div>
    </header>
  );
}