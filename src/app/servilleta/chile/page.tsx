/**
 * Copyright © 2026 CreaTuActivo.com
 * Ruta: /servilleta/chile
 *
 * La Presentación para Chile (13 dic 2026): el mismo deck de /servilleta, que se
 * reconoce en esta dirección (`paisDeRuta`) y cambia lo que es de allá: sus cifras
 * del dolor, los pesos chilenos (el plan de Chile usa 1.000 pesos donde los otros
 * países usan un dólar), las dos líneas de Gano iTouch Chile (Ganocafé, con trufa
 * y sin Ganoderma, y Cuidado personal) y la guía en texto. Sin video todavía.
 * Datos: queswa.app docs/gano/chile.
 *
 * Dirección propia para que Google la posicione en Chile; todas se declaran
 * con hreflang. Por qué y cómo → src/lib/servilleta-pais.ts. Es una ruta fija, así
 * que gana sobre /servilleta/[constructorId] (el enlace viejo con el socio en la ruta).
 */

import type { Metadata } from 'next';
import Presentacion from '../page';
import { imagenesPresentacion } from '../og';
import { IDIOMAS_SERVILLETA, RUTA_SERVILLETA } from '@/lib/servilleta-pais';

const TITULO = 'Plan servilleta Gano Excel en Chile: presentación 2026';
const DESCRIPCION =
  'La presentación del plan servilleta de Gano Excel para Chile, en pesos chilenos, con un simulador del plan de compensación. Por CreaTuActivo, distribuidores independientes.';
const URL_PAGINA = `https://creatuactivo.com${RUTA_SERVILLETA.CL}`;

export const metadata: Metadata = {
  // Sin «oficial», igual que las otras: un distribuidor no se presenta como la
  // página de la marca.
  title: TITULO,
  description: DESCRIPCION,
  keywords: [
    'plan servilleta gano excel chile',
    'gano excel chile',
    'gano itouch chile',
    'plan de compensacion gano excel chile',
    'presentacion gano excel chile',
  ],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    title: TITULO,
    url: URL_PAGINA,
    description: DESCRIPCION,
    type: 'website',
    locale: 'es_CL',
    siteName: 'CreaTuActivo',
    images: imagenesPresentacion('CL'),
  },
  twitter: {
    card: 'summary_large_image',
    title: TITULO,
    description: 'La presentación del plan servilleta de Gano Excel para Chile, por CreaTuActivo, distribuidores independientes.',
  },
  alternates: {
    canonical: RUTA_SERVILLETA.CL,
    languages: IDIOMAS_SERVILLETA,
  },
};

export default function ServilletaChile() {
  return <Presentacion />;
}
