import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Toaster } from 'sonner';

export const metadata = {
  title: 'Sistema de Gestão de Currículos',
  description: 'Projeto de gestão de currículos com Next.js, Tailwind, React Hook Form e validação com yup.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-slate-50 text-slate-950">
        <Header />
        <main className="container mx-auto px-4 py-8">{children}</main>
        <Footer />
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
