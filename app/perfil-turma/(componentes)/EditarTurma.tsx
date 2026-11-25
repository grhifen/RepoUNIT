"use client"
import Image from "next/image";
import "./EditarTurma.css"
import { RefObject, useState } from "react"


export default function EditarPerfil( { editarREF, turma, setTurma, descricao, setDescricao }: { editarREF:RefObject<HTMLDialogElement | null>, turma: string, setTurma: Function, descricao: string, setDescricao: Function} ): any {
    const [turmaInput, setTurmaInput] = useState(turma);
    const [descricaoInput, setDescricaoInput] = useState(descricao);


    function closePopup() {
      const dialog = editarREF.current;
      if (!dialog || !dialog.open) return;
      // anima a saída e só então fecha de verdade
      dialog.dataset.closing = "true";
      window.setTimeout(() => {
        dialog.close();
        delete dialog.dataset.closing;
      }, 180);
    }

    return (
      <>
        <dialog
          ref={editarREF}
          className="home-dialog"
          onClick={(event) => {
            // clicar fora da caixa (no fundo escurecido) fecha o pop-up
            if (event.target === editarREF.current) closePopup();
          }}

        >
          <form className="home-form">
            <h2>Editar Perfil</h2>

            <label className="home-label">
              Nome
              <input
                className="home-input"
                value={turmaInput}
                onChange={(event) => setTurmaInput(event.target.value)}
                placeholder="Título da publicação"
              />
            </label>

            <label className="home-label">
              Descrição
              <textarea
                className="home-textarea"
                value={descricaoInput}
                onChange={(event) => setDescricaoInput(event.target.value)}
                rows={4}
                placeholder="O que você gostaria de compartilhar?"
              />
            </label>

            <div className="home-actions">
              <button
                type="button"
                onClick={closePopup}
                className="home-btn secondary"
              >
                Cancelar
              </button>
              <button type="button" onClick={() => {setTurma(turmaInput); setDescricao(descricaoInput)}}className="home-btn primary">
                Publicar
              </button>
            </div>
          </form>
        </dialog>
      </>
    );
  }
