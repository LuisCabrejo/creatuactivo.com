/**
 * Copyright © 2026 CreaTuActivo.com
 * Ruta: /servilleta/bolivia
 *
 * La Presentación para Bolivia (Director, 6 dic 2026): el mismo deck de
 * /servilleta, que se reconoce en esta dirección (`paisDeRuta`) y cambia lo que es
 * de allá: las cifras del dolor (8 de cada 10 y 8 de cada 10), los bolivianos, las
 * dos líneas del catálogo de Gano Itouch Bolivia, el 10 % base en lugar del Kit y
 * la guía en texto. Sin video todavía: el de Colombia dice pesos. Dirección propia
 * para que Google la posicione en Bolivia; las tres se declaran con hreflang. Por
 * qué y cómo → src/lib/servilleta-pais.ts.
 *
 * El simulador del Binario SE QUEDA (Director, 6 dic 2026), explicado por el
 * consumo: lo que se paga sale del producto que alguien compra y vuelve a comprar.
 * Nunca «inversión» ni «rendimiento».
 *
 * Es una ruta fija, así que gana sobre /servilleta/[constructorId] (el enlace
 * viejo con el socio en la ruta).
 */

import type { Metadata } from 'next';
import Presentacion from '../page';
import { imagenesPresentacion } from '../og';
import { IDIOMAS_SERVILLETA, RUTA_SERVILLETA } from '@/lib/servilleta-pais';

const TITULO = 'Plan servilleta Gano Excel en Bolivia: presentación 2026';
const DESCRIPCION =
  'La presentación del plan servilleta de Gano Excel para Bolivia, en bolivianos, con un simulador del plan de compensación. Por CreaTuActivo, distribuidores independientes.';
const URL_PAGINA = `https://creatuactivo.com${RUTA_SERVILLETA.BO}`;

export const metadata: Metadata = {
  // Sin «oficial», igual que las otras dos: un distribuidor no se presenta como la
  // página de la marca.
  title: TITULO,
  description: DESCRIPCION,
  keywords: [
    'plan servilleta gano excel bolivia',
    'gano excel bolivia',
    'gano itouch bolivia',
    'plan de compensacion gano excel bolivia',
    'presentacion gano excel bolivia',
  ],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    title: TITULO,
    url: URL_PAGINA,
    description: 'La presentación del plan servilleta de Gano Excel para Bolivia, en bolivianos y con un simulador del plan de compensación. Por CreaTuActivo, distribuidores independientes.',
    type: 'website',
    locale: 'es_BO',
    siteName: 'CreaTuActivo',
    images: imagenesPresentacion('BO'),
  },
  twitter: {
    card: 'summary_large_image',
    title: TITULO,
    description: 'La presentación del plan servilleta de Gano Excel para Bolivia, por CreaTuActivo, distribuidores independientes.',
  },
  alternates: {
    canonical: RUTA_SERVILLETA.BO,
    languages: IDIOMAS_SERVILLETA,
  },
};

export default function ServilletaBolivia() {
  return <Presentacion />;
}
