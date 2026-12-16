/**
 * Copyright © 2026 CreaTuActivo.com
 * Ruta: /servilleta/peru
 *
 * La Presentación para Perú (13 dic 2026): el mismo deck de /servilleta, que se
 * reconoce en esta dirección (`paisDeRuta`) y cambia lo que es de allá: sus cifras
 * del dolor, los dólares, las tres líneas de Gano iTouch Perú y la guía en texto.
 * Con su video (plan-servilleta-pe-v1, 13 dic 2026). Datos: queswa.app docs/gano/peru.
 *
 * Dirección propia para que Google la posicione en Perú; todas se declaran
 * con hreflang. Por qué y cómo → src/lib/servilleta-pais.ts. Es una ruta fija, así
 * que gana sobre /servilleta/[constructorId] (el enlace viejo con el socio en la ruta).
 */

import type { Metadata } from 'next';
import Presentacion from '../page';
import { imagenesPresentacion } from '../og';
import { IDIOMAS_SERVILLETA, RUTA_SERVILLETA } from '@/lib/servilleta-pais';

const TITULO = 'Plan servilleta Gano Excel en Perú: presentación 2026';
const DESCRIPCION =
  'La presentación del plan servilleta de Gano Excel para Perú, en dólares, con un simulador del plan de compensación. Por CreaTuActivo, distribuidores independientes.';
const URL_PAGINA = `https://creatuactivo.com${RUTA_SERVILLETA.PE}`;

export const metadata: Metadata = {
  // Sin «oficial», igual que las otras: un distribuidor no se presenta como la
  // página de la marca.
  title: TITULO,
  description: DESCRIPCION,
  keywords: [
    'plan servilleta gano excel peru',
    'gano excel peru',
    'gano itouch peru',
    'plan de compensacion gano excel peru',
    'presentacion gano excel peru',
  ],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    title: TITULO,
    url: URL_PAGINA,
    description: DESCRIPCION,
    type: 'website',
    locale: 'es_PE',
    siteName: 'CreaTuActivo',
    images: imagenesPresentacion('PE'),
  },
  twitter: {
    card: 'summary_large_image',
    title: TITULO,
    description: 'La presentación del plan servilleta de Gano Excel para Perú, por CreaTuActivo, distribuidores independientes.',
  },
  alternates: {
    canonical: RUTA_SERVILLETA.PE,
    languages: IDIOMAS_SERVILLETA,
  },
};

export default function ServilletaPeru() {
  return <Presentacion />;
}
