"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import "./homepage.css";

type Post = {
  id: number;
  author: string;
  role: string;
  title: string;
  content: string;
  group: string;
  likes: number;
  liked: boolean;
};

const initialPosts: Post[] = [
  {
    id: 1,
    author: "Helena Vasconcelos",
    role: "Professora · Redação",
    title: "Como estruturar uma redação nota 1000?",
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

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [reason, setReason] = useState("");
  const [reportDetails, setReportDetails] = useState("");
  const [group, setGroup] = useState("Comunidade CEPI");
  const [activeFilter, setActiveFilter] = useState("Todos");
  const [messageReported, setMessageReported] = useState("");

  // <dialog> nativo: abre como pop-up, fecha com Esc e bloqueia o fundo
  const dialogRef = useRef<HTMLDialogElement>(null);
  const ReportRef = useRef<HTMLDialogElement>(null);

  function openPopup(popup:string, reportedName:string) {
    console.log("dwpandowa")
    if (popup == "denuncia"){
      setMessageReported(reportedName)
      setReason("")
      setReportDetails("")
      const report_popup = ReportRef.current;
      if (!report_popup) return;
      delete report_popup.dataset.closing;
      report_popup.showModal();
    } else if (popup == "post"){
      const dialog = dialogRef.current;
      console.log(dialog)
      if (!dialog) return;
      delete dialog.dataset.closing;
      dialog.showModal();
    }
  }

  function closePopup(popup:string) {
    if (popup == "denuncia"){
      const report_popup = ReportRef.current;
      if (!report_popup || !report_popup.open) return;
      // anima a saída e só então fecha de verdade
      report_popup.dataset.closing = "true";
      window.setTimeout(() => {
        report_popup.close();
        delete report_popup.dataset.closing;
      }, 180);
    } else if (popup == "post"){
      const dialog = dialogRef.current;
      if (!dialog || !dialog.open) return;
      // anima a saída e só então fecha de verdade
      dialog.dataset.closing = "true";
      window.setTimeout(() => {
        dialog.close();
        delete dialog.dataset.closing;
      }, 180);
    }
  }

  function handlePublish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim() || !content.trim()) return;

    const newPost: Post = {
      id: Date.now(),
      author: "Lucas Mendes",
      role: "Aluno · 3º Ano A",
      title: title.trim(),
      content: content.trim(),
      group,
      likes: 0,
      liked: false,
    };

    setPosts((current) => [newPost, ...current]);
    setTitle("");
    setContent("");
    closePopup("post");
  }

  function toggleLike(id: number) {
    setPosts((current) =>
      current.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.likes + (post.liked ? -1 : 1),
            }
          : post
      )
    );
  }

  const filteredPosts =
    activeFilter === "Todos"
      ? posts
      : posts.filter((post) => post.group === activeFilter);

  return (
    <main id="home-page-wrapper">
      <div className="home-container">
        <header className="home-header">
          <div className="home-header-info">
            <h1>CEPI Expansão · Connect</h1>
            <span>Comunidade Escolar</span>
          </div>

          <Link href="/questionario" className="home-poll-btn">
            Fazer Questionário
          </Link>
        </header>

        <nav className="home-filters" aria-label="Filtrar por grupo">
          {GROUPS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setActiveFilter(item)}
              aria-pressed={activeFilter === item}
              className={`home-filter-btn ${
                activeFilter === item ? "active" : ""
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
              <article key={post.id} className="home-post">
                <div className="home-post-top">
                  <div
                    className={`home-avatar ${isTeacher ? "teacher" : ""}`}
                    aria-hidden="true"
                  >
                    {post.author.slice(0, 2).toUpperCase()}
                  </div>

                  <div>
                    <h3 className="home-author">
                      {post.author}
                      {isTeacher && (
                        <span className="home-teacher-badge">Docente</span>
                      )}
                    </h3>
                    <p className="home-role">{post.role}</p>
                  </div>
                  <button className="dotscontainer" onClick={() => {openPopup("denuncia", post.author)}}>
                    <Image
                      src="/assets/menu-dots.png"
                      alt="Botão de denuncias"
                      width={20}
                      height={20}
                      className="dotsimage"
                    />
                  </button>
                </div>

                <span className="home-group-badge">{post.group}</span>

                <h4 className="home-post-title">{post.title}</h4>
                <p className="home-post-text">{post.content}</p>

                <div className="home-post-footer">
                  <button
                    type="button"
                    onClick={() => toggleLike(post.id)}
                    aria-pressed={post.liked}
                    className={`home-like-btn ${post.liked ? "liked" : ""}`}
                  >
                    {post.liked ? "♥" : "♡"} {post.likes}{" "}
                    {post.likes === 1 ? "curtida" : "curtidas"}
                  </button>
                </div>
              </article>
            );
          })}

          {filteredPosts.length === 0 && (
            <p className="home-empty">
              Nenhuma publicação encontrada neste grupo.
            </p>
          )}
        </section>
      </div>

      {/* Botão + que abre o pop-up de nova publicação */}
      <button
        type="button"
        onClick={() => {openPopup("post", "")}}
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
          if (event.target === dialogRef.current) closePopup("post");
        }}
      >
        <form onSubmit={handlePublish} className="home-form">
          <h2>Criar publicação</h2>

          <label className="home-label">
            Título
            <input
              className="home-input"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              placeholder="Título da publicação"
            />
          </label>

          <label className="home-label">
            Conteúdo
            <textarea
              className="home-textarea"
              value={reportDetails}
              onChange={(event) => setReportDetails(event.target.value)}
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
              onClick={() => {closePopup("post")}}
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

      {/* Denuncia */}
      <dialog
        ref={ReportRef}
        className="home-dialog"
        onClick={(event) => {
          // clicar fora da caixa (no fundo escurecido) fecha o pop-up
          if (event.target === ReportRef.current) closePopup("denuncia");
        }}
      >
        <form className="home-form">
          <h2>Denunciar publicação de {messageReported} </h2>

          <label className="home-label">
            Motivo da denuncia
            <input
              className="home-input"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Ex: Bullying"
            />
          </label>

          <label className="home-label">
            Detalhamento
            <textarea
              className="home-textarea"
              value={content}
              onChange={(event) => setContent(event.target.value)}
              rows={4}
              placeholder="A publicação me ofendeu por conta de..."
            />
          </label>

          <div className="home-actions">
            <button
              type="button"
              onClick={() => {closePopup("denuncia")}}
              className="home-btn secondary"
            >
              Cancelar
            </button>
            <button type="submit" className="home-btn primary" onClick={() => {closePopup("denuncia")}}>
              Enviar
            </button>
          </div>
        </form>
      </dialog>
    </main>
  );
}
