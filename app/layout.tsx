import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

// Configuração de fonte do Next.js
const inter = Inter({ subsets: ['latin'] });

// Definição dos metadados (para SEO e aba do navegador)
export const metadata: Metadata = {
  title: 'EcoInova Ltda. - Energia Solar Acessível',
  description: 'Página institucional da EcoInova: Missão, Visão e Valores para democratizar a energia limpa no Brasil.',
};

// Componente RootLayout (O esqueleto HTML)
export default function RootLayout({
  children, // Isso é o seu app/page.jsx
}: {
  children: React.ReactNode;
}) {
  return (
    // 1. A TAG <html> ESTAVA FALTANDO!
    <html lang="pt-BR">
      {/*
        2. A TAG <body> ESTAVA FALTANDO! 
        Aqui usamos a classe da fonte importada para aplicar a fonte Inter ao corpo.
      */}
      <body className={inter.className}>
        {/*
          O 'children' é onde o seu conteúdo da EcoInova (page.jsx) será injetado.
        */}
        {children}
      </body>
    </html>
  );
}