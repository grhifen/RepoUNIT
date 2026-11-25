"use client"
import Image from "next/image";
import "./EditarPerfil.css"
import { RefObject, useState } from "react"

type post = {
  id: number;
  author: string;
  role: string;
  title: string;
  images: string[];
  content: string;
  group: string;
  likes: number;
  liked: boolean;
};

export default function EditarPerfil( { editarREF, author, setAuthor, descricao, setDescricao }: { editarREF:RefObject<HTMLDialogElement | null>, author: string, setAuthor: Function, descricao: string, setDescricao: Function } ): any {
    const [authorInput, setAuthorInput] = useState(author);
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
                value={authorInput}
                onChange={(event) => setAuthorInput(event.target.value)}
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
              <button type="button" onClick={() => {setAuthor(authorInput); setDescricao(descricaoInput)}}className="home-btn primary">
                Publicar
              </button>
            </div>
          </form>
        </dialog>
      </>
    );
  }
