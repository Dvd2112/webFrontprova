import './globals.css'; // Importa as cores (Neon/Preto)
import Link from 'next/link'; // O "<a>" turbinado do Next.js
import { Inter } from 'next/font/google'; // Fonte padrão bonita

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Gerenciador de Casas',
  description: 'App criado com Next.js e MockAPI',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body className={inter.className}>
        
        {/* --- NAVBAR FIXO (Aparece em todas as páginas) --- */}
        <nav style={styles.nav}>
          <ul style={styles.ul}>
            <li>
              <Link href="/" style={styles.link}>
                CADASTRAR
              </Link>
            </li>
            <li>
              <Link href="/listar" style={styles.link}>
                LISTAR IMÓVEIS
              </Link>
            </li>
          </ul>
        </nav>

        {/* --- CONTEÚDO DA PÁGINA (Muda conforme a rota) --- */}
        {children}

      </body>
    </html>
  );
}

// Estilização simples do Menu (Pode ser separado no CSS se preferir)
const styles = {
  nav: {
    borderBottom: '2px solid #39ff14', // Linha Neon
    padding: '20px',
    marginBottom: '30px',
    backgroundColor: '#0a0a0a'
  },
  ul: {
    display: 'flex',
    justifyContent: 'center',
    gap: '40px',
    listStyle: 'none',
    margin: 0,
    padding: 0
  },
  link: {
    color: '#39ff14',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '1.1rem',
    textTransform: 'uppercase',
    letterSpacing: '1px'
  }
};