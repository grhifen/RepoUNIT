"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import "./contatos.css";

type ContactType = "Contato" | "Grupo";

interface Conversation {
  id: number;
  name: string;
  type: ContactType;
  description: string;
  initials: string;
  color: string;
}

const conversations: Conversation[] = [
  {
    id: 1,
    name: "João Silva",
    type: "Contato",
    description: "Contato privado",
    initials: "JS",
    color: "#2563eb",
  },
  {
    id: 2,
    name: "Maria Oliveira",
    type: "Contato",
    description: "Contato privado",
    initials: "MO",
    color: "#9333ea",
  },
  {
    id: 3,
    name: "Equipe de Desenvolvimento",
    type: "Grupo",
    description: "Grupo de conversa",
    initials: "ED",
    color: "#0891b2",
  },
  {
    id: 4,
    name: "Equipe de Design",
    type: "Grupo",
    description: "Grupo de conversa",
    initials: "ED",
    color: "#ea580c",
  },
  {
    id: 5,
    name: "Pedro Santos",
    type: "Contato",
    description: "Contato privado",
    initials: "PS",
    color: "#16a34a",
  },
];

export default function ContatosPage() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"Geral" | ContactType>("Geral");

  const filteredConversations = useMemo(() => {
    return conversations.filter((conversation) => {
      const matchesSearch = conversation.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "Geral" || conversation.type === filter;

      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  function openConversation(conversation: Conversation) {
    const params = new URLSearchParams({
      conversationId: String(conversation.id),
      type: conversation.type,
      name: conversation.name,
    });

    router.push(`/chat-responsavel?${params.toString()}`);
  }

  return (
    <main className="contacts-page">
      <section className="contacts-container">
        <header className="contacts-header">
          <div>
            <h1>Conversas</h1>
            <p>Seus contatos e grupos em um só lugar.</p>
          </div>

          <span className="contacts-total">
            {filteredConversations.length} conversas
          </span>
        </header>

        <div className="contacts-search">
          <span className="search-icon">⌕</span>

          <input
            type="text"
            placeholder="Pesquisar contatos ou grupos..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          {search && (
            <button
              className="clear-search"
              onClick={() => setSearch("")}
              aria-label="Limpar pesquisa"
            >
              ×
            </button>
          )}
        </div>

        <nav className="contacts-filters">
          {(["Geral", "Contato", "Grupo"] as const).map((item) => (
            <button
              key={item}
              className={`filter-button ${
                filter === item ? "active" : ""
              }`}
              onClick={() => setFilter(item)}
            >
              {item === "Geral" ? "Geral" : `${item}s`}
            </button>
          ))}
        </nav>

        <div className="contacts-list">
          {filteredConversations.length > 0 ? (
            filteredConversations.map((conversation) => (
              <button
                key={conversation.id}
                className="contact-item"
                onClick={() => openConversation(conversation)}
              >
                <div
                  className="contact-avatar"
                  style={{ backgroundColor: conversation.color }}
                >
                  {conversation.initials}
                </div>

                <div className="contact-info">
                  <h2>{conversation.name}</h2>
                  <p>{conversation.description}</p>
                </div>

                <span className="contact-type">
                  {conversation.type}
                </span>

                <span className="contact-arrow">›</span>
              </button>
            ))
          ) : (
            <div className="contacts-empty">
              <span>⌕</span>
              <h2>Nenhuma conversa encontrada</h2>
              <p>Tente pesquisar por outro nome ou alterar o filtro.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}