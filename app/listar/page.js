// app/listar/page.js
"use client";
import { useCasas } from '../hooks/useCasas'; // Reutiliza o Script!
import styles from './lista.module.css';      // Estilo específico desta pag

export default function Listar() {
  const { casas, loading, deletarCasa } = useCasas();

  return (
    <div>
      <h1 style={{textAlign: 'center', color: '#39ff14'}}>Imóveis Disponíveis</h1>
      <div style={{textAlign:'center'}}><a href="/" style={{color: 'white'}}>Voltar para Cadastro</a></div>

      {loading && <p style={{textAlign: 'center', color: 'white'}}>Carregando...</p>}

      <div className={styles.container}>
        {casas.map((casa) => (
          <div key={casa.id} className={styles.card}>
            <h3 style={{color: '#39ff14'}}>Casa #{casa.id}</h3>
            
            <div>
                <span className={styles.label}>Endereço:</span><br/>
                <span className={styles.value}>{casa.endereco}</span>
            </div>
            <div style={{marginTop: '10px'}}>
                <span className={styles.label}>Ano:</span><br/>
                <span className={styles.value}>{casa.ano_construct}</span>
            </div>

            <button 
                className={styles.btnDelete} 
                onClick={() => deletarCasa(casa.id)}
            >
                Excluir
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}