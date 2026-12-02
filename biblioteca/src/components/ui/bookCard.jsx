import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const coresPorGenero = {
  Romance: "bg-rose-200 text-rose-900 dark:bg-rose-900 dark:text-rose-100",
  "Ficção científica": "bg-sky-200 text-sky-900 dark:bg-sky-900 dark:text-sky-100",
  Fantasia: "bg-violet-200 text-violet-900 dark:bg-violet-900 dark:text-violet-100",
  História: "bg-amber-200 text-amber-900 dark:bg-amber-900 dark:text-amber-100",
  Tecnologia: "bg-emerald-200 text-emerald-900 dark:bg-emerald-900 dark:text-emerald-100",
  Infantil: "bg-orange-200 text-orange-900 dark:bg-orange-900 dark:text-orange-100",
};

export default function BookCard({ book, emprestado, onEmprestar }) {
  const { title, author, genre, pages, available } = book;
  const podeEmprestar = available && !emprestado;

  let rotulo = "Emprestar";
  if (!available) rotulo = "Indisponível";
  else if (emprestado) rotulo = "Emprestado";

  return (
    <Card className="group transition-shadow hover:shadow-lg">
      <CardContent>
        <div
          className={`mb-3 flex h-32 items-center justify-center rounded-lg text-5xl font-bold transition-transform group-hover:scale-105 ${coresPorGenero[genre]}`}
        >
          {title.charAt(0)}
        </div>
        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">{author}</p>
        <p className="mb-3 text-xs text-slate-500 dark:text-slate-400">
          {genre} · {pages} páginas
        </p>
        <Button
          className="w-full"
          disabled={!podeEmprestar}
          onClick={() => onEmprestar(book)}
        >
          {rotulo}
        </Button>
      </CardContent>
    </Card>
  );
}