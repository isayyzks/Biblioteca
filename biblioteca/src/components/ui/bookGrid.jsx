import BookCard from "@/components/BookCard";

export default function BookGrid({ books, generoAtivo, emprestimos, onEmprestar }) {
  const livrosVisiveis =
    generoAtivo === "Todos"
      ? books
      : books.filter((book) => book.genre === generoAtivo);

  return (
    <div id="catalogo" className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
      {livrosVisiveis.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          emprestado={emprestimos.some((livro) => livro.id === book.id)}
          onEmprestar={onEmprestar}
        />
      ))}
    </div>
  );
}