"use client"
import Image from "next/image";
import "./perfil.css"
import Post from "./(componentes)/post"
import AdicionarPost from "./(componentes)/adicionarpost"
import EditarPerfil from "./(componentes)/EditarPerfil";
import { useRouter } from "next/navigation"
import { Ref, RefObject, useRef, useState } from "react";
import Link from "next/link";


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

const posts_exemplo: post[] = [
  {
    id: 1,
    author: "Helena Vasconcelos",
    role: "Professora · Redação",
    title: "Como estruturar uma redação nota 1000?",
    images: ["/null"],
    content:
      "Nesta semana vamos revisar a estrutura de tese, repertório sociocultural legitimado e os 5 elementos obrigatórios da proposta de intervenção.",
    group: "Preparatório ENEM",
    likes: 12,
    liked: false,
  },
  {
    id: 2,
    author: "Lucas Mendes",
    role: "Aluno · 3º Ano A",
    title: "Dúvida sobre matemática",
    content:
      "Alguém pode explicar de um jeito prático como encontrar as coordenadas do vértice de uma parábola?",
    images: ["/null"],
    group: "Turma 3A",
    likes: 8,
    liked: false,
  },
];



const GROUPS = [
  "Todos",
  "Comunidade CEPI",
  "Turma 3A",
  "Preparatório ENEM",
  "Clube de Robótica",
];


export default function Perfil() {
  const adicionarREF = useRef<HTMLTextAreaElement>(null);
  const editarREF = useRef<HTMLDialogElement>(null);
  const [author, setAuthor] = useState<string>("Lucas Mendes");
  const [descricao, setDescricao] = useState<string>("");
  const [posts, setPosts] = useState<post[]>(posts_exemplo);
  const router = useRouter();

  const adicionarPost = (post: post): void => {
    setPosts(...posts, post);
  }






  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [group, setGroup] = useState("Comunidade CEPI");
  const [activeFilter, setActiveFilter] = useState("Todos");

  // <dialog> nativo: abre como pop-up, fecha com Esc e bloqueia o fundo
  const dialogRef = useRef<HTMLDialogElement>(null);

  function openPopup(ref: RefObject<HTMLDialogElement | null>) {
    const dialog = ref.current;
    console.log(ref.current)
    if (!dialog) return;
    delete dialog.dataset.closing;
    dialog.showModal();
  }

  function closePopup() {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;
    // anima a saída e só então fecha de verdade
    dialog.dataset.closing = "true";
    window.setTimeout(() => {
      dialog.close();
      delete dialog.dataset.closing;
    }, 180);
  }

  function handlePublish(event: any) {
    event.preventDefault();

    if (!title.trim() || !content.trim()) return;

    const newPost: post = {
      id: Date.now(),
      author: "Lucas Mendes",
      role: "Aluno · 3º Ano A",
      title: title.trim(),
      images: [""],
      content: content.trim(),
      group,
      likes: 0,
      liked: false,
    };

    setPosts((current) => [newPost, ...current]);
    setTitle("");
    setContent("");
    closePopup();
  }

  

  const postsPerfil = posts.filter((post) => { return post.author === "Lucas Mendes" })

  const filteredPosts =
    activeFilter === "Todos"
      ? postsPerfil
      : postsPerfil.filter((post) => post.group === activeFilter);


  return (
    <main>
      <div className="turma-shell">
        <header className="turma-hero">
          <div className="turma-hero-top">
            <Link href="/" className="turma-back">
              Voltar ao início
            </Link>
            <button type="button" className="turma-btn ghost" onClick={() => { openPopup(editarREF) }}>
              Editar turma
            </button>
          </div>

          <div className="turma-identity">
            <div className="turma-emblem" aria-hidden="true">
              {author.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h1>{author}</h1>
              <p className="turma-meta">Aluno 3° Ano</p>
            </div>
          </div>

          <p className="turma-desc">{descricao}</p>


        </header>

        <section >
          <div className="home-container">


            <nav className="home-filters" aria-label="Filtrar por grupo">
              {GROUPS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setActiveFilter(item)}
                  aria-pressed={activeFilter === item}
                  className={`home-filter-btn ${activeFilter === item ? "active" : ""
                    }`}
                >
                  {item}
                </button>
              ))}
            </nav>

            <section className="home-feed" aria-label="Publicações">
              {filteredPosts.map((post) => {
                const isTeacher = post.role.toLowerCase().includes("professor");

                return (
                  <Post key={post.id} post={post} setPosts={setPosts}/>
                );
              })}

              {filteredPosts.length === 0 && (
                <p className="home-empty">
                  Nenhuma publicação encontrada neste perfil.
                </p>
              )}
            </section>
          </div>
        </section>
      </div>

      {/* Botão + que abre o pop-up de nova publicação */}
      <button
        type="button"
        onClick={() => { openPopup(dialogRef) }}
        aria-label="Criar publicação"
        className="home-fab"
      >
        +
      </button>

      {/* Pop-up */}

      <dialog
        ref={dialogRef}
        className="home-dialog"
        onClick={(event) => {
          // clicar fora da caixa (no fundo escurecido) fecha o pop-up
          if (event.target === dialogRef.current) closePopup();
        }}
      >
        <form onSubmit={handlePublish} className="home-form">
          <h2>Criar publicação</h2>

          <label className="home-label">
            Título
            <input
              className="home-input"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Título da publicação"
            />
          </label>

          <label className="home-label">
            Conteúdo
            <textarea
              className="home-textarea"
              value={content}
              onChange={(event) => setContent(event.target.value)}
              rows={4}
              placeholder="O que você gostaria de compartilhar?"
            />
          </label>

          <label className="home-label">
            Grupo
            <select
              className="home-select"
              value={group}
              onChange={(event) => setGroup(event.target.value)}
            >
              {GROUPS.filter((item) => item !== "Todos").map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>

          <div className="home-actions">
            <button
              type="button"
              onClick={closePopup}
              className="home-btn secondary"
            >
              Cancelar
            </button>
            <button type="submit" className="home-btn primary">
              Publicar
            </button>
          </div>
        </form>
      </dialog>
      <EditarPerfil editarREF={editarREF} author={author} setAuthor={setAuthor} descricao={descricao} setDescricao={setDescricao} />
    </main>
  );
}



