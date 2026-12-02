import { useState } from "react";
import { books, genres } from "@/data/books";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FilterBar from "@/components/FilterBar";
import BookGrid from "@/components/BookGrid";

export default function App() {
  const [generoAtivo, setGeneroAtivo] = useState("Todos");
  const [emprestimos, setEmprestimos] = useState([]);

  function emprestar(book) {
    setEmprestimos((atual) => {
      if (atual.some((livro) => livro.id === book.id)) return atual;
      return [...atual, book];
    });
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header totalEmprestimos={emprestimos.length} />
      <main className="mx-auto max-w-5xl space-y-6 px-4 py-6">
        <FilterBar
          genres={genres}
          generoAtivo={generoAtivo}
          onChangeGenero={setGeneroAtivo}
        />
        <BookGrid
          books={books}
          generoAtivo={generoAtivo}
          emprestimos={emprestimos}
          onEmprestar={emprestar}
        />
      </main>
      <Footer />
    </div>
  );
}