"use client";
import "./chat.css";
import Denuncias from "@/componentes/denuncias";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

import { useRouter } from "next/navigation";

interface Conversation {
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

export default function ChatPage() {
  const router = useRouter();

  // Conversa selecionada
  const [selectedTeam, setSelectedTeam] =
    useState<Conversation | null>(null);

  // Mensagens
  const [messages, setMessages] = useState<Message[]>([]);

  // Campo de mensagem
  const [message, setMessage] = useState("");

  // Imagens
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Referências
  const fileInputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Controles do Pop up
  const ReportRef = useRef<HTMLDialogElement>(null);
  const [reportDetails, setReportDetails] = useState("");
  const [messageReported, setMessageReported] = useState("");
  const [reason, setReason] = useState("");

  // Recuperar conversa recebida pela URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    
    const conversationId = Number(params.get("conversationId"));
    const conversationName = params.get("name");

    if (
      conversationId &&
      Number.isFinite(conversationId) &&
      conversationName
    ) {
      setSelectedTeam({
        TeamId: conversationId,
        TeamName: conversationName,
      });
    }
  }, []);

  // Filtrar mensagens da conversa atual
  const filteredMessages = messages.filter(
    (msg) => msg.teamId === selectedTeam?.TeamId
  );

  // Rolagem automática
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, selectedTeam]);

  // Voltar para contatos
  const handleBack = () => {
    router.push("/contatos-responsavel");
  };

  // Selecionar imagem
  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Selecione uma imagem válida.");
      e.target.value = "";
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    const url = URL.createObjectURL(file);

    setSelectedFile(file);
    setPreviewUrl(url);
  };

  // Remover imagem selecionada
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
  const handleTypingInput = (e: ChangeEvent<HTMLInputElement>) => {
    setMessage(e.target.value);
  };

  // Enviar mensagem
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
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

    setMessages((prevMessages) => [
      ...prevMessages,
      newMessage,
    ]);

    setMessage("");
    setSelectedFile(null);
    setPreviewUrl(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Denunciar mensagem recebida

  function openPopup(reportedName:string) {
    setMessageReported(reportedName)
    setReason("")
    setReportDetails("")
    const report_popup = ReportRef.current;
    if (!report_popup) return;
    delete report_popup.dataset.closing;
    report_popup.showModal();
  }

  const reportMessage = (keymessage: React.MouseEvent<HTMLDivElement>, messagesender:string) => {
    const keymessagevalue = keymessage.currentTarget.classList.value
    if (keymessagevalue == "message-bubble received"){
      openPopup(messagesender)
    }
  }

  return (
    <div id="chat-page-wrapper">
      <div className="chat-container">

        <main className="chat-window">

          {/* CABEÇALHO */}
          <header className="chat-header">

            <button
              type="button"
              className="back-contacts-btn"
              onClick={handleBack}
            >
              ← Voltar aos contatos
            </button>

            <div className="chat-header-info">
              <h3>
                {selectedTeam?.TeamName || "Conversa"}
              </h3>

              <span>
                {selectedTeam ? "Conversa privada" : ""}
              </span>
            </div>

          </header>

          {selectedTeam ? (
            <>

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
                        onClick={(self) => reportMessage(self, selectedTeam?.TeamName || "Conversa")}
                      >

                        {!isSent && (
                          <span className="message-sender">
                            {msg.author}
                          </span>
                        )}

                        {msg.fileUrl && (
                          <div className="message-image-container">
                            <img
                              src={msg.fileUrl}
                              className="chat-image"
                              alt="Imagem enviada"
                            />
                          </div>
                        )}

                        {msg.message && (
                          <span className="message-text">
                            {msg.message}
                          </span>
                        )}

                        <span className="message-timestamp">
                          {msg.timestamp}
                        </span>

                      </div>
                    );
                  })
                )}

                <div ref={bottomRef} />

              </div>

              {/* PRÉ-VISUALIZAÇÃO DA IMAGEM */}
              {previewUrl && (
                <div className="image-preview-container">

                  <div className="image-preview-content">
                    <img
                      src={previewUrl}
                      alt="Pré-visualização da imagem"
                    />

                    <button
                      type="button"
                      onClick={clearFile}
                      className="remove-preview-btn"
                    >
                      ×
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

                <label
                  htmlFor="file-upload"
                  className="file-upload-btn"
                  title="Anexar imagem"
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

                <button
                  type="submit"
                  disabled={!message.trim() && !selectedFile}
                >
                  Enviar
                </button>

              </form>

            </>
          ) : (
            <div className="no-chat-selected">
              Selecione uma conversa na página de contatos.
            </div>
          )}

          <Denuncias
            ReportRef={ReportRef}
            reportDetails={reportDetails}
            messageReported={messageReported}
            reason={reason}
            setReason={setReason}
            setReportDetails={setReportDetails}
          />

        </main>

      </div>
    </div>
  );
}
