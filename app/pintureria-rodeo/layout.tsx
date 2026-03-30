import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Caso de Éxito: Pinturería Rodeo | Nuvvora',
  description: 'Digitalización completa de sucursales por Nuvvora para Pinturería Rodeo en Mendoza, Argentina.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
