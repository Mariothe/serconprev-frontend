import React, { useState } from "react";

export default function App() {
  const [submitted, setSubmitted] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const form = new FormData(e.target);
    const payload = {};
    for (let pair of form.entries()) payload[pair[0]] = pair[1];

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      setSubmitted(data);
      if (data && data.downloadUrl) {
        window.open(`${import.meta.env.VITE_API_URL}${data.downloadUrl}`, "_blank");
      }
    } catch (err) {
      alert("Erro ao enviar: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
        <div className="bg-white shadow-lg rounded-2xl p-6 max-w-2xl w-full text-center">
          <h1 className="text-xl font-bold mb-4">Cadastro Finalizado ✅</h1>
          <p><strong>Data/Hora:</strong> {submitted.dataHora}</p>
          <p><strong>Nome:</strong> {submitted.nome}</p>
          <p><strong>CPF:</strong> {submitted.cpf}</p>
          <p className="mt-3 text-sm">Um e-mail com o comprovante foi enviado para a administração.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <form onSubmit={handleSubmit} className="max-w-5xl mx-auto bg-white p-6 rounded-xl shadow-lg grid gap-4">
        <h1 className="text-2xl font-bold text-center">SERCONPREV - Censo Unificado</h1>
        <input name="nome" placeholder="Nome completo" required className="border p-2" />
        <input name="cpf" placeholder="CPF" required className="border p-2" />
        <input name="matricula" placeholder="Matrícula" className="border p-2" />
        <button type="submit" disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded">
          {loading ? "Enviando..." : "Finalizar Cadastro"}
        </button>
      </form>
    </div>
  );
}
