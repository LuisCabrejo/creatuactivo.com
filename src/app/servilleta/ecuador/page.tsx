/**
 * Copyright © 2026 CreaTuActivo.com
 * Ruta: /servilleta/ecuador
 *
 * La Presentación para Ecuador (13 dic 2026): el mismo deck de /servilleta, que se
 * reconoce en esta dirección (`paisDeRuta`) y cambia lo que es de allá: sus cifras
 * del dolor, los dólares, las cuatro líneas de Gano iTouch Ecuador y la guía en
 * texto, y su video (plan-servilleta-ec-v2, 16 dic 2026). Datos: queswa.app docs/gano/ecuador.
 *
 * Dirección propia para que Google la posicione en Ecuador; todas se declaran
 * con hreflang. Por qué y cómo → src/lib/servilleta-pais.ts. Es una ruta fija, así
 * que gana sobre /servilleta/[constructorId] (el enlace viejo con el socio en la ruta).
 */

import type { Metadata } from 'next';
import Presentacion from '../page';
import { imagenesPresentacion } from '../og';
import { IDIOMAS_SERVILLETA, RUTA_SERVILLETA } from '@/lib/servilleta-pais';

const TITULO = 'Plan servilleta Gano Excel en Ecuador: presentación 2026';
const DESCRIPCION =
  'La presentación del plan servilleta de Gano Excel para Ecuador, en dólares, con un simulador del plan de compensación. Por CreaTuActivo, distribuidores independientes.';
const URL_PAGINA = `https://creatuactivo.com${RUTA_SERVILLETA.EC}`;

export const metadata: Metadata = {
  // Sin «oficial», igual que las otras: un distribuidor no se presenta como la
  // página de la marca.
  title: TITULO,
  description: DESCRIPCION,
  keywords: [
    'plan servilleta gano excel ecuador',
    'gano excel ecuador',
    'gano itouch ecuador',
    'plan de compensacion gano excel ecuador',
    'presentacion gano excel ecuador',
  ],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    title: TITULO,
    url: URL_PAGINA,
    description: DESCRIPCION,
    type: 'website',
    locale: 'es_EC',
    siteName: 'CreaTuActivo',
    images: imagenesPresentacion('EC'),
  },
  twitter: {
    card: 'summary_large_image',
    title: TITULO,
    description: 'La presentación del plan servilleta de Gano Excel para Ecuador, por CreaTuActivo, distribuidores independientes.',
  },
  alternates: {
    canonical: RUTA_SERVILLETA.EC,
    languages: IDIOMAS_SERVILLETA,
  },
};

export default function ServilletaEcuador() {
  return <Presentacion />;
}
