import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Caso de Éxito: Marca Personal | Nuvvora',
  description: 'Sistema de captación, gestión y monetización para Marca Personal por Nuvvora.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
