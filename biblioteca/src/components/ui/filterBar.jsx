import { Button } from "@/components/ui/button";

export default function FilterBar({ genres, generoAtivo, onChangeGenero }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por gênero">
      {genres.map((genre) => {
        const ativo = genre === generoAtivo;
        return (
          <Button
            key={genre}
            variant={ativo ? "default" : "outline"}
            aria-pressed={ativo}
            onClick={() => onChangeGenero(genre)}
          >
            {genre}
          </Button>
        );
      })}
    </div>
  );
}