"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import "./homepage.css";

type CommentReply = {
  id: number;
  author: string;
  role: string;
  content: string;
  createdAt: string;
};

type Comment = {
  id: number;
  author: string;
  role: string;
  content: string;
  createdAt: string;
  replies: CommentReply[];
};

type Post = {
  id: number;
  author: string;
  role: string;
  title: string;
  content: string;
  group: string;
  likes: number;
  liked: boolean;
  comments: Comment[];
};

const POSTS_STORAGE_KEY = "riseup:posts:v1";
const CURRENT_USER = {
  name: 'Lucas Mendes',
  role: 'Aluno · 3º Ano A',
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
    comments: [],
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
    comments: [],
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
  const [reportReason, setReportReason] = useState("");
  const [reportDescription, setReportDescription] = useState("");
  const [postTitle, setPostTitle] = useState("");
  const [postContent, setPostContent] = useState("");
  const [group, setGroup] = useState("Comunidade CEPI");
  const [activeFilter, setActiveFilter] = useState("Todos");
  const [messageReported, setMessageReported] = useState("");
  const [postsLoaded, setPostsLoaded] = useState(false);
  const [expandedComments, setExpandedComments] = useState<Record<number, boolean>>({});
  const [commentDrafts, setCommentDrafts] = useState<Record<number, string>>({});
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [activeReplyKey, setActiveReplyKey] = useState<string | null>(null);

  // Carrega e salva as publicações no navegador, sem backend.
  useEffect(() => {
    try {
      const savedPosts = window.localStorage.getItem(POSTS_STORAGE_KEY);
      if (savedPosts) {
        const parsedPosts = JSON.parse(savedPosts) as Post[];
        if (Array.isArray(parsedPosts)) {
          setPosts(parsedPosts.map((post) => ({
            ...post,
            comments: Array.isArray(post.comments)
              ? post.comments.map((comment) => ({
                  ...comment,
                  replies: Array.isArray(comment.replies) ? comment.replies : [],
                }))
              : [],
          })));
        }
      } else {
        setPosts(initialPosts.map((post) => ({ ...post, comments: [] })));
      }
    } catch (error) {
      console.error("Não foi possível carregar as publicações salvas:", error);
      setPosts(initialPosts.map((post) => ({ ...post, comments: [] })));
    } finally {
      setPostsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!postsLoaded) return;
    try {
      window.localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));
    } catch (error) {
      console.error("Não foi possível salvar as publicações:", error);
    }
  }, [posts, postsLoaded]);

  // <dialog> nativo: abre como pop-up, fecha com Esc e bloqueia o fundo
  const dialogRef = useRef<HTMLDialogElement>(null);
  const ReportRef = useRef<HTMLDialogElement>(null);

  function openPopup(popup:string, reportedName:string) {
    console.log("dwpandowa")
    if (popup == "denuncia"){
      setMessageReported(reportedName)
      setReportReason("")
      setReportDescription("")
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

    if (!postTitle.trim() || !postContent.trim()) return;

    const newPost: Post = {
      id: Date.now(),
      author: CURRENT_USER.name,
      role: CURRENT_USER.role,
      title: postTitle.trim(),
      content: postContent.trim(),
      group,
      likes: 0,
      liked: false,
      comments: [],
    };

    setPosts((current) => [newPost, ...current]);
    setPostTitle("");
    setPostContent("");
    closePopup("post");
  }

  function canDeleteContent(author: string) {
    const isModerator = CURRENT_USER.role.toLowerCase().includes("professora");
    return author === CURRENT_USER.name || isModerator;
  }

  function toggleComments(postId: number) {
    setExpandedComments((current) => ({
      ...current,
      [postId]: !current[postId],
    }));
  }

  function handleAddComment(postId: number) {
    const content = commentDrafts[postId]?.trim();
    if (!content) return;

    const newComment: Comment = {
      id: Date.now(),
      author: CURRENT_USER.name,
      role: CURRENT_USER.role,
      content,
      createdAt: new Date().toISOString(),
      replies: [],
    };

    setPosts((current) => current.map((post) =>
      post.id === postId
        ? { ...post, comments: [...(post.comments ?? []), newComment] }
        : post
    ));
    setCommentDrafts((current) => ({ ...current, [postId]: "" }));
  }

  function handleAddReply(postId: number, commentId: number) {
    const key = `${postId}:${commentId}`;
    const content = replyDrafts[key]?.trim();
    if (!content) return;

    const newReply: CommentReply = {
      id: Date.now(),
      author: CURRENT_USER.name,
      role: CURRENT_USER.role,
      content,
      createdAt: new Date().toISOString(),
    };

    setPosts((current) => current.map((post) =>
      post.id === postId
        ? {
            ...post,
            comments: (post.comments ?? []).map((comment) =>
              comment.id === commentId
                ? { ...comment, replies: [...(comment.replies ?? []), newReply] }
                : comment
            ),
          }
        : post
    ));
    setReplyDrafts((current) => ({ ...current, [key]: "" }));
    setActiveReplyKey(null);
  }

  function handleDeleteComment(postId: number, commentId: number) {
    setPosts((current) => current.map((post) =>
      post.id === postId
        ? {
            ...post,
            comments: (post.comments ?? []).filter((comment) =>
              comment.id !== commentId || !canDeleteContent(comment.author)
            ),
          }
        : post
    ));
  }

  function handleDeleteReply(postId: number, commentId: number, replyId: number) {
    setPosts((current) => current.map((post) =>
      post.id === postId
        ? {
            ...post,
            comments: (post.comments ?? []).map((comment) =>
              comment.id === commentId
                ? {
                    ...comment,
                    replies: (comment.replies ?? []).filter((reply) =>
                      reply.id !== replyId || !canDeleteContent(reply.author)
                    ),
                  }
                : comment
            ),
          }
        : post
    ));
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
                  <button
                    type="button"
                    className="home-comment-toggle"
                    onClick={() => toggleComments(post.id)}
                    aria-expanded={!!expandedComments[post.id]}
                    aria-controls={`comments-${post.id}`}
                  >
                    ◌ {post.comments?.length ?? 0}{" "}
                    {(post.comments?.length ?? 0) === 1 ? "comentário" : "comentários"}
                  </button>
                </div>

                {expandedComments[post.id] && (
                  <section id={`comments-${post.id}`} className="home-comments" aria-label="Comentários da publicação">
                    {(post.comments ?? []).length === 0 ? (
                      <p className="home-comments-empty">Ainda não há comentários. Seja o primeiro!</p>
                    ) : (
                      (post.comments ?? []).map((comment) => {
                        const replyKey = `${post.id}:${comment.id}`;
                        return (
                          <div key={comment.id} className="home-comment">
                            <div className="home-comment-avatar">
                              {comment.author.slice(0, 2).toUpperCase()}
                            </div>
                            <div className="home-comment-body">
                              <div className="home-comment-bubble">
                                <div className="home-comment-heading">
                                  <strong>{comment.author}</strong>
                                  <span>{comment.role}</span>
                                </div>
                                <p>{comment.content}</p>
                              </div>
                              <div className="home-comment-actions">
                                <span>{new Date(comment.createdAt).toLocaleString("pt-BR")}</span>
                                <button type="button" onClick={() => setActiveReplyKey(activeReplyKey === replyKey ? null : replyKey)}>
                                  Responder
                                </button>
                                {canDeleteContent(comment.author) && (
                                  <button type="button" className="home-comment-delete" onClick={() => handleDeleteComment(post.id, comment.id)}>
                                    Excluir
                                  </button>
                                )}
                              </div>

                              {(comment.replies ?? []).map((reply) => (
                                <div key={reply.id} className="home-reply">
                                  <div className="home-comment-avatar home-reply-avatar">
                                    {reply.author.slice(0, 2).toUpperCase()}
                                  </div>
                                  <div className="home-comment-body">
                                    <div className="home-comment-bubble">
                                      <div className="home-comment-heading">
                                        <strong>{reply.author}</strong>
                                        <span>{reply.role}</span>
                                      </div>
                                      <p>{reply.content}</p>
                                    </div>
                                    <div className="home-comment-actions">
                                      <span>{new Date(reply.createdAt).toLocaleString("pt-BR")}</span>
                                      {canDeleteContent(reply.author) && (
                                        <button type="button" className="home-comment-delete" onClick={() => handleDeleteReply(post.id, comment.id, reply.id)}>
                                          Excluir
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              ))}

                              {activeReplyKey === replyKey && (
                                <form className="home-reply-form" onSubmit={(event) => { event.preventDefault(); handleAddReply(post.id, comment.id); }}>
                                  <input
                                    className="home-comment-input"
                                    value={replyDrafts[replyKey] ?? ""}
                                    onChange={(event) => setReplyDrafts((current) => ({ ...current, [replyKey]: event.target.value }))}
                                    placeholder="Escreva uma resposta..."
                                    aria-label="Escreva uma resposta"
                                  />
                                  <button type="submit" className="home-comment-send">Enviar</button>
                                </form>
                              )}
                            </div>
                          </div>
                        );
                      })
                    )}

                    <form className="home-comment-form" onSubmit={(event) => { event.preventDefault(); handleAddComment(post.id); }}>
                      <input
                        className="home-comment-input"
                        value={commentDrafts[post.id] ?? ""}
                        onChange={(event) => setCommentDrafts((current) => ({ ...current, [post.id]: event.target.value }))}
                        placeholder="Escreva um comentário..."
                        aria-label="Escreva um comentário"
                      />
                      <button type="submit" className="home-comment-send">Comentar</button>
                    </form>
                  </section>
                )}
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
              value={postTitle}
              onChange={(event) => setPostTitle(event.target.value)}
              placeholder="Título da publicação"
            />
          </label>

          <label className="home-label">
            Conteúdo
            <textarea
              className="home-textarea"
              value={postContent}
              onChange={(event) => setPostContent(event.target.value)}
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
              value={reportReason}
              onChange={(event) => setReportReason(event.target.value)}
              placeholder="Ex: Bullying"
            />
          </label>

          <label className="home-label">
            Detalhamento
            <textarea
              className="home-textarea"
              value={reportDescription}
              onChange={(event) => setReportDescription(event.target.value)}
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
