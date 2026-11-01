"use client";
import "./chat.css";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

interface Team {
  TeamId: number;
  TeamName: string;
}

interface Message {
  id: number;
  teamId: number;
  userId: number;
  author: string;
  message: string;
  fileUrl: string | null;
  timestamp: string;
}

const currentUser = {
  userId: 1,
  username: "Adryel",
};

// Conversas disponíveis
const initialTeams: Team[] = [
  { TeamId: 1, TeamName: "Equipe de Desenvolvimento" },
  { TeamId: 2, TeamName: "Equipe de Design" },
  { TeamId: 3, TeamName: "Equipe Geral" },
];

export default function ChatPage() {
  // Conversas
  const [teams] = useState<Team[]>(initialTeams);

  const [selectedTeam, setSelectedTeam] = useState<Team | null>(
    null
  );

  // Mensagens
  const [messages, setMessages] = useState<Message[]>([]);

  // Campo de mensagem
  const [message, setMessage] = useState("");

  // Imagens
  const [selectedFile, setSelectedFile] = useState<File | null>(
    null
  );

  const [previewUrl, setPreviewUrl] = useState<string | null>(
    null
  );

  // Referências
  const fileInputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Liberar URLs temporárias ao sair da página
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }

      messages.forEach((msg) => {
        if (msg.fileUrl?.startsWith("blob:")) {
          URL.revokeObjectURL(msg.fileUrl);
        }
      });
    };
  }, []);

  // Mensagens da conversa selecionada
  const filteredMessages = messages.filter(
    (msg) => msg.teamId === selectedTeam?.TeamId
  );

  // Scroll automático
  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, selectedTeam]);

  // Selecionar equipe
  const handleSelectTeam = (team: Team) => {
    setSelectedTeam(team);
    setMessage("");
    clearFile();
  };

  // Selecionar imagem
  const handleFileSelect = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Selecione uma imagem válida.");
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    const url = URL.createObjectURL(file);

    setSelectedFile(file);
    setPreviewUrl(url);
  };

  // Limpar imagem selecionada
  const clearFile = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setSelectedFile(null);
    setPreviewUrl(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Digitação
  const handleTypingInput = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    setMessage(e.target.value);
  };

  // Enviar mensagem
  const handleSubmit = (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!selectedTeam) return;

    if (!message.trim() && !selectedFile) return;

    const newMessage: Message = {
      id: Date.now(),
      teamId: selectedTeam.TeamId,
      userId: currentUser.userId,
      author: currentUser.username,
      message: message.trim(),
      fileUrl: previewUrl,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    // Adicionar mensagem à conversa
    setMessages((prevMessages) => [
      ...prevMessages,
      newMessage,
    ]);

    // Limpar campos
    setMessage("");
    setSelectedFile(null);
    setPreviewUrl(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Renderização
  return (
    <div id="chat-page-wrapper">
      <div className="chat-container">

        {/* BARRA LATERAL */}
        <aside className="chat-sidebar">

          <div className="sidebar-header">
            <h2>Seus Chats</h2>
          </div>

          <div className="chat-list">
            {teams.map((team) => (
              <div
                key={team.TeamId}
                className={`chat-list-item ${
                  selectedTeam?.TeamId === team.TeamId
                    ? "active"
                    : ""
                }`}
                onClick={() => handleSelectTeam(team)}
              >
                <div className="chat-item-info">
                  <span className="chat-item-name">
                    {team.TeamName}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </aside>

        {/* JANELA DO CHAT */}
        <main className="chat-window">

          {!selectedTeam ? (
            <div className="no-chat-selected">
              Selecione um chat na barra lateral →
            </div>
          ) : (
            <>

              {/* CABEÇALHO */}
              <div className="chat-header">
                <h3>{selectedTeam.TeamName}</h3>
              </div>

              {/* LISTA DE MENSAGENS */}
              <div className="message-list">

                {filteredMessages.length === 0 ? (
                  <div className="no-chat-selected">
                    Nenhuma mensagem ainda. Seja o primeiro a enviar!
                  </div>
                ) : (
                  filteredMessages.map((msg) => {

                    const isSent =
                      msg.userId === currentUser.userId;

                    return (
                      <div
                        key={msg.id}
                        className={`message-bubble ${
                          isSent ? "sent" : "received"
                        }`}
                      >

                        {!isSent && (
                          <span className="message-sender">
                            {msg.author}
                          </span>
                        )}

                        {/* IMAGEM */}
                        {msg.fileUrl && (
                          <div className="message-image-container">
                            <img
                              src={msg.fileUrl}
                              className="chat-image"
                              alt="Imagem enviada"
                              style={{
                                maxWidth: "100%",
                                borderRadius: "8px",
                                display: "block",
                              }}
                            />
                          </div>
                        )}

                        {/* TEXTO */}
                        {msg.message && (
                          <span
                            className="message-text"
                            style={{
                              display: "block",
                              marginTop: msg.fileUrl
                                ? "5px"
                                : "0",
                            }}
                          >
                            {msg.message}
                          </span>
                        )}

                        {/* HORÁRIO */}
                        <span className="message-timestamp">
                          {msg.timestamp}
                        </span>

                      </div>
                    );
                  })
                )}

                <div ref={bottomRef}></div>

              </div>

              {/* PRÉ-VISUALIZAÇÃO DA IMAGEM */}
              {previewUrl && (
                <div
                  className="image-preview-container"
                  style={{
                    padding: "10px",
                    background: "rgba(0,0,0,0.1)",
                    display: "flex",
                  }}
                >
                  <div style={{ position: "relative" }}>

                    <img
                      src={previewUrl}
                      alt="Preview"
                      style={{
                        height: "80px",
                        borderRadius: "5px",
                      }}
                    />

                    <button
                      type="button"
                      onClick={clearFile}
                      style={{
                        position: "absolute",
                        top: -5,
                        right: -5,
                        background: "red",
                        color: "white",
                        borderRadius: "50%",
                        border: "none",
                        cursor: "pointer",
                        width: "20px",
                        height: "20px",
                      }}
                    >
                      X
                    </button>

                  </div>
                </div>
              )}

              {/* FORMULÁRIO DE ENVIO */}
              <form
                className="message-input-form"
                onSubmit={handleSubmit}
              >

                <input
                  type="text"
                  placeholder="Digite sua mensagem..."
                  value={message}
                  onChange={handleTypingInput}
                />

                {/* SELECIONAR IMAGEM */}
                <label
                  htmlFor="file-upload"
                  className="file-upload-btn"
                  style={{
                    cursor: "pointer",
                    margin: "0 10px",
                  }}
                >
                  📷
                </label>

                <input
                  id="file-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  ref={fileInputRef}
                  style={{ display: "none" }}
                />

                {/* BOTÃO ENVIAR */}
                <button
                  type="submit"
                  disabled={
                    !message.trim() && !selectedFile
                  }
                >
                  Enviar
                </button>

              </form>

            </>
          )}

        </main>

      </div>
    </div>
  );
}
