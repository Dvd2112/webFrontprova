
"use client";
import { useState, useEffect } from 'react';

const URL_API = 'https://69320d0111a8738467d15d8a.mockapi.io/dvd/21/casa';

export function useCasas() {
  const [casas, setCasas] = useState([]);
  const [loading, setLoading] = useState(false);

  // Função para buscar (GET)
  async function carregarCasas() {
    setLoading(true);
    try {
      const res = await fetch(URL_API);
      const data = await res.json();
      setCasas(data);
    } catch (error) {
      console.error("Erro ao buscar", error);
    } finally {
      setLoading(false);
    }
  }

  // Função para criar (POST)
  async function criarCasa(novaCasa) {
    try {
      await fetch(URL_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novaCasa)
      });
      alert("Casa cadastrada!");
    } catch (error) {
      alert("Erro ao cadastrar");
    }
  }


  async function deletarCasa(id) {
    if (!confirm("Tem certeza?")) return;
    try {
      await fetch(`${URL_API}/${id}`, { method: 'DELETE' });
      setCasas(casas.filter(casa => casa.id !== id));
    } catch (error) {
      alert("Erro ao deletar");
    }
  }


  useEffect(() => {
    carregarCasas();
  }, []);

  return { casas, loading, criarCasa, deletarCasa };
}