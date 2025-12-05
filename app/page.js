// app/page.js
"use client";
import { useState } from 'react';
import { useCasas } from './hooks/useCasas'; // Importa o Script
import styles from './page.module.css';      // Importa o Estilo

export default function Cadastro() {
  const { criarCasa } = useCasas(); // Pega só a função de criar do nosso script
  const [form, setForm] = useState({ endereco: '', ano: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    criarCasa({
      endereco: form.endereco,
      ano_construct: parseInt(form.ano)
    });
    setForm({ endereco: '', ano: '' }); // Limpa o form
  };

  return (
    <main className={styles.main}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h2>Cadastrar Casa</h2>
        
        <label>Endereço</label>
        <input 
          className={styles.input}
          type="text" 
          placeholder="Rua..." 
          value={form.endereco}
          onChange={(e) => setForm({...form, endereco: e.target.value})}
        />

        <label>Ano</label>
        <input 
          className={styles.input}
          type="number" 
          placeholder="2024" 
          value={form.ano}
          onChange={(e) => setForm({...form, ano: e.target.value})}
        />

        <button type="submit" className={styles.botao}>Enviar Dados</button>
        
        <div style={{textAlign: 'center', marginTop: '10px'}}>
            <a href="/listar" style={{color: '#000', fontWeight: 'bold'}}>Ver Lista &rarr;</a>
        </div>
      </form>
    </main>
  );
}