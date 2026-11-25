"use client";
import Link from "next/link";
import EditarTurma from "./(componentes)/EditarTurma";
import { RefObject, useRef, useState } from "react";
import "./turma.css";

type Post = {
  id: number;
  author: string;
  role: string;
  title: string;
  content: string;
  likes: number;
  liked: boolean;
  pinned?: boolean;
};

type Member = {
  id: number;
  name: string;
  role: "Professor" | "Aluno" | "Representante";
  detail: string;
};

type Tab = "publicacoes" | "integrantes" | "materiais";

// ---------- dados de exemplo (troque por dados do seu backend) ----------
const TURMA = {
  nome: "3º Ano A",
  curso: "Ensino Médio Integrado",
  turno: "Integral",
  sala: "Sala 12",
  ano: 2026,
  descricao:
    "Turma do 3º ano focada no preparatório ENEM e nos projetos de conclusão de curso. Avisos, dúvidas e materiais ficam aqui.",
};

const POSTS_EXEMPLO: Post[] = [
  {
    id: 1,
    author: "Helena Vasconcelos",
    role: "Professora · Redação",
    title: "Simulado de redação na sexta",
    content:
      "Levem o repertório sociocultural já pesquisado. A proposta será divulgada no início da aula e o tempo é de 1h30.",
    likes: 12,
    liked: false,
    pinned: true,
  },
  {
    id: 2,
    author: "Lucas Mendes",
    role: "Aluno · 3º Ano A",
    title: "Dúvida sobre matemática",
    content:
      "Alguém pode explicar de um jeito prático como encontrar as coordenadas do vértice de uma parábola?",
    likes: 8,
    liked: false,
  },
  {
    id: 3,
    author: "Vitor Leal",
    role: "Representante · 3º Ano A",
    title: "Lista de presença da formatura",
    content:
      "Quem ainda não confirmou presença na formatura, responda até quarta-feira para fecharmos o número de convites.",
    likes: 5,
    liked: false,
  },
];

const MEMBROS: Member[] = [
  { id: 1, name: "Helena Vasconcelos", role: "Professor", detail: "Redação" },
  { id: 2, name: "Carlos Almeida", role: "Professor", detail: "Matemática" },
  { id: 3, name: "Vitor Leal", role: "Representante", detail: "Representante de turma" },
  { id: 4, name: "Lucas Mendes", role: "Aluno", detail: "Matrícula 2023.0142" },
  { id: 5, name: "Ana Beatriz Souza", role: "Aluno", detail: "Matrícula 2023.0087" },
  { id: 6, name: "João Pedro Lima", role: "Aluno", detail: "Matrícula 2023.0119" },
];

const TABS: { id: Tab; label: string }[] = [
  { id: "publicacoes", label: "Publicações" },
  { id: "integrantes", label: "Integrantes" },
];

function initials(name: string) {
  return name.split(" ").slice(0, 2).map((p) => p[0]).join("").toUpperCase();
}

export default function PerfilTurma() {
  const [tab, setTab] = useState<Tab>("publicacoes");
  const [posts, setPosts] = useState<Post[]>(POSTS_EXEMPLO);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [turma, setTurma] = useState(TURMA.nome);
  const [descricao, setDescricao] = useState(TURMA.descricao);


  const dialogRef = useRef<HTMLDialogElement>(null);
  const editarREF = useRef<HTMLDialogElement>(null);

  const professores = MEMBROS.filter((m) => m.role === "Professor");
  const alunos = MEMBROS.filter((m) => m.role !== "Professor");

  function handlePublish(event: React.FormEvent) {
    event.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const novo: Post = {
      id: Date.now(),
      author: "Vitor Leal",
      role: "Representante · 3º Ano A",
      title: title.trim(),
      content: content.trim(),
      likes: 0,
      liked: false,
    };

    setPosts((atual) => [novo, ...atual]);
    setTitle("");
    setContent("");
    dialogRef.current?.close();
  }

  function openPopup(ref: RefObject<HTMLDialogElement | null>) {
    const dialog = ref.current;
    console.log(ref.current)
    if (!dialog) return;
    delete dialog.dataset.closing;
    dialog.showModal();
  }

  function toggleLike(id: number) {
    setPosts((atual) =>
      atual.map((p) =>
        p.id === id
          ? { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) }
          : p
      )
    );
  }

  // post fixado sempre primeiro
  const ordenados = [...posts].sort(
    (a, b) => Number(!!b.pinned) - Number(!!a.pinned)
  );

  return (
    <main id="turma-page">
      <div className="turma-shell">
        {/* ---------- cabeçalho da turma ---------- */}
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
              3A
            </div>
            <div>
              <h1>{turma}</h1>
              <p className="turma-meta">
                {TURMA.curso}, turno {TURMA.turno.toLowerCase()}, {TURMA.sala}
              </p>
            </div>
          </div>

          <p className="turma-desc">{descricao}</p>


        </header>
        <EditarTurma editarREF={editarREF} turma={turma} setTurma={setTurma}  descricao={descricao} setDescricao={setDescricao}></EditarTurma>
        {/* ---------- abas ---------- */}
        <div className="turma-tabs" role="tablist" aria-label="Seções da turma">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`painel-${t.id}`}
              onClick={() => setTab(t.id)}
              className={`turma-tab ${tab === t.id ? "active" : ""}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* ---------- publicações ---------- */}
        {tab === "publicacoes" && (
          <section
            id="painel-publicacoes"
            role="tabpanel"
            aria-labelledby="tab-publicacoes"
            className="turma-feed"
          >
            {ordenados.map((post) => {
              const isTeacher = post.role.toLowerCase().includes("professor");
              return (
                <article key={post.id} className="turma-post">
                  <div className="turma-post-top">
                    <div className={`turma-avatar ${isTeacher ? "teacher" : ""}`} aria-hidden="true">
                      {initials(post.author)}
                    </div>
                    <div>
                      <h3 className="turma-author">
                        {post.author}
                        {isTeacher && <span className="turma-badge">Docente</span>}
                      </h3>
                      <p className="turma-role">{post.role}</p>
                    </div>
                    {post.pinned && <span className="turma-pin">Fixado</span>}
                  </div>

                  <h4 className="turma-post-title">{post.title}</h4>
                  <p className="turma-post-text">{post.content}</p>

                  <div className="turma-post-footer">
                    <button
                      type="button"
                      onClick={() => toggleLike(post.id)}
                      aria-pressed={post.liked}
                      className={`turma-like ${post.liked ? "liked" : ""}`}
                    >
                      {post.liked ? "♥" : "♡"} {post.likes}{" "}
                      {post.likes === 1 ? "curtida" : "curtidas"}
                    </button>
                  </div>
                </article>
              );
            })}
          </section>
        )}

        {/* ---------- integrantes ---------- */}
        {tab === "integrantes" && (
          <section
            id="painel-integrantes"
            role="tabpanel"
            aria-labelledby="tab-integrantes"
            className="turma-members"
          >
            <h2>Professores</h2>
            <ul className="turma-list">
              {professores.map((m) => (
                <li key={m.id} className="turma-member">
                  <div className="turma-avatar teacher" aria-hidden="true">{initials(m.name)}</div>
                  <div>
                    <p className="turma-member-name">{m.name}</p>
                    <p className="turma-role">{m.detail}</p>
                  </div>
                </li>
              ))}
            </ul>

            <h2>Alunos</h2>
            <ul className="turma-list">
              {alunos.map((m) => (
                <li key={m.id} className="turma-member">
                  <div className="turma-avatar" aria-hidden="true">{initials(m.name)}</div>
                  <div>
                    <p className="turma-member-name">
                      {m.name}
                      {m.role === "Representante" && (
                        <span className="turma-badge">Representante</span>
                      )}
                    </p>
                    <p className="turma-role">{m.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

      </div>

      {/* ---------- botão + e pop-up ---------- */}
      <button
        type="button"
        className="turma-fab"
        aria-label="Criar publicação"
        onClick={() => dialogRef.current?.showModal()}
      >
        +
      </button>

      <dialog
        ref={dialogRef}
        className="turma-dialog"
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <form onSubmit={handlePublish} className="turma-form">
          <h2>Nova publicação na turma</h2>

          <label className="turma-label">
            Título
            <input
              className="turma-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Do que se trata?"
            />
          </label>

          <label className="turma-label">
            Conteúdo
            <textarea
              className="turma-textarea"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              placeholder="Escreva o aviso, a dúvida ou o recado"
            />
          </label>

          <div className="turma-actions">
            <button
              type="button"
              className="turma-btn secondary"
              onClick={() => dialogRef.current?.close()}
            >
              Cancelar
            </button>
            <button type="submit" className="turma-btn primary">
              Publicar
            </button>
          </div>
        </form>
      </dialog>
    </main>
  );
}
