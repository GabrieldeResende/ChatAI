"use client";

import { useState } from "react";

interface Message {
  id: string;
  user: string;
  response: string;
}

export default function ChatBox() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!input.trim()) return;

    setLoading(true);
    const userMessage = input;
    setInput("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessages([
          ...messages,
          {
            id: Date.now().toString(),
            user: userMessage,
            response: data.response,
          },
        ]);
      } else {
        alert("Erro: " + data.error);
      }
    } catch (error) {
      alert(`Erro ao conectar com a API ${error}`);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setMessages([]);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4 shadow-lg">
        <h1 className="text-2xl font-bold">Chat IA</h1>
        <p className="text-sm opacity-90">Powered by Google Gemini</p>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 mt-10">
            <p>No message yet. Start Chat!</p>
          </div>
        ) : (
          messages.map((msg) => (
            <div key={msg.id}>
              {/* User Message */}
              <div className="flex justify-end mb-2">
                <div className="bg-blue-500 text-black p-3 rounded-lg max-w-xs">
                  {msg.user}
                </div>
              </div>
              {/* AI Response */}
              <div className="flex justify-start mb-4">
                <div className="bg-gray-300 text-gray-900 p-3 rounded-lg max-w-xs">
                  {msg.response}
                </div>
              </div>
            </div>
          ))
        )}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-300 text-gray-900 p-3 rounded-lg">
              Thinking...
            </div>
          </div>
        )}
      </div>

      <div className="bg-white border-t p-2 shadow-lg flex justify-end">
        <form onSubmit={handleSubmit} className="flex w-10/12 gap-2">
          <input
            type="text"
            value={input}
            onChange={(element) => setInput(element.target.value)}
            placeholder="Type your message..."
            disabled={loading}
            className="flex-1 px-2 py-1.5 border text-black border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
          >
            {loading ? "Enviando..." : "Enviar"}
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
          >
            Limpar
          </button>
        </form>
      </div>
    </div>
  );
}
