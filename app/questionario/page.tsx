"use client";
import "./questionario.css";

import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";

const interessesIniciais = [
  "Jogos",
  "Estudos",
  "Esportes",
  "Matemática",
  "História",
  "Artes",
  "Física",
  "Biologia",
  "Português",
  "Educação Física",
  "Geografia",
  "Química",
  "Inglês",
  "Literatura",
  "Programação",
  "Música",
  "Cinema",
  "Tecnologia",
  "Filosofia",
  "Sociologia",
  "Redação",
  "Robótica",
];

export default function QuestionarioPage() {
  const [busca, setBusca] = useState("");
  const [selecionados, setSelecionados] = useState<string[]>([]);
  const [confirmado, setConfirmado] = useState(false);

  const interessesFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();

    if (!termo) {
      return interessesIniciais;
    }

    return interessesIniciais.filter((interesse) =>
      interesse.toLowerCase().includes(termo)
    );
  }, [busca]);

  const handleBusca = (e: ChangeEvent<HTMLInputElement>) => {
    setBusca(e.target.value);
    setConfirmado(false);
  };

  const handleToggleInteresse = (interesse: string) => {
    setConfirmado(false);
    setSelecionados((atuais) =>
      atuais.includes(interesse)
        ? atuais.filter((item) => item !== interesse)
        : [...atuais, interesse]
    );
  };

  const handleConfirmar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (selecionados.length === 0) {
      return;
    }

    setConfirmado(true);
  };

  return (
    <div id="questionario-page-wrapper">
      <form className="questionario-container" onSubmit={handleConfirmar}>
        <h1 className="questionario-title">Do que você mais gosta?</h1>

        <label className="questionario-search">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
            <path
              d="M20 20L16.5 16.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <input
            type="search"
            placeholder="Ex: Jogos, Estudos, Esportes, etc."
            value={busca}
            onChange={handleBusca}
            aria-label="Buscar interesses"
          />
        </label>

        <div className="questionario-grid-wrap">
          <div className="questionario-grid">
            {interessesFiltrados.length === 0 ? (
              <p className="interesse-vazio">Nenhum interesse encontrado.</p>
            ) : (
              interessesFiltrados.map((interesse) => {
                const selecionado = selecionados.includes(interesse);

                return (
                  <button
                    key={interesse}
                    type="button"
                    className={`interesse-chip${selecionado ? " selected" : ""}`}
                    onClick={() => handleToggleInteresse(interesse)}
                    aria-pressed={selecionado}
                  >
                    {interesse}
                  </button>
                );
              })
            )}
          </div>
        </div>

        <button
          type="submit"
          className="questionario-confirmar"
          disabled={selecionados.length === 0}
        >
          Confirmar
        </button>

        <p className="questionario-feedback" aria-live="polite">
          {confirmado
            ? `Preferências salvas: ${selecionados.join(", ")}.`
            : ""}
        </p>
      </form>
    </div>
  );
}
