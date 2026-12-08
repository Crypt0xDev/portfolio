import type { Metadata } from 'next';
import { UiNotFoundPage } from './modules/notFound/UiNotFoundPage';

export const metadata: Metadata = {
  title: 'Página no encontrada',
  robots: { index: false },
};

export default function NotFound() {
  return <UiNotFoundPage />;
}
