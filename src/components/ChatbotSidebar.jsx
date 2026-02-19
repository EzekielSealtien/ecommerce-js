import { useState, useRef, useEffect } from "react";
import "./ChatbotSidebar.css";

const ChatbotSidebar = () => {
  const [open, setOpen] = useState(true);
  const [messages, setMessages] = useState([
    {
      id: 1,
      from: "bot",
      text: "Hi! I'm your shopping assistant. How can I help?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendMessage = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const userMsg = { id: Date.now(), from: "user", text: trimmed };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);

    // Add a placeholder bot message while waiting
    const placeholderId = Date.now() + 1;
    setMessages((m) => [
      ...m,
      { id: placeholderId, from: "bot", text: "thinking..." },
    ]);

    try {
      let localUrl = "http://localhost:8000/api/chatbot-response";
      let prodUrl =
        "https://ecommercebackendpython-5aa0caf0d4a3.herokuapp.com/api/chatbot-response";
      const resp = await fetch(prodUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });

      if (!resp.ok) {
        const text = await resp.text();
        throw new Error(text || `HTTP ${resp.status}`);
      }

      const data = await resp.json();
      const answer =
        data.answer ||
        "Je n’ai pas cette information dans la base de connaissance.";

      setMessages((m) =>
        m.map((msg) =>
          msg.id === placeholderId ? { ...msg, text: answer } : msg,
        ),
      );
    } catch (err) {
      setMessages((m) =>
        m.map((msg) =>
          msg.id === placeholderId
            ? {
                ...msg,
                text: "Une erreur est survenue.Veuillez essayer plutard!",
              }
            : msg,
        ),
      );
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside className={`chatbot-sidebar ${open ? "open" : "closed"}`}>
      <div className="chatbot-header">
        <div className="chatbot-title"></div>
        <div className="chatbot-controls">
          <button
            className="chatbot-toggle"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close chatbot" : "Open chatbot"}
          >
            <span className="chatbot-toggle-symbol" aria-hidden="true">
              {open ? "🤖" : "🤖"}
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div className="chatbot-body">
          <div className="chatbot-messages" ref={listRef}>
            {messages.map((m) => (
              <div key={m.id} className={`chat-msg ${m.from}`}>
                <div className="chat-text">{m.text}</div>
              </div>
            ))}
          </div>

          <form className="chatbot-form" onSubmit={sendMessage}>
            <input
              className="chatbot-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about products, delivery options..."
            />
            <button className="chatbot-send" type="submit">
              Send
            </button>
          </form>
        </div>
      )}
    </aside>
  );
};

export default ChatbotSidebar;
