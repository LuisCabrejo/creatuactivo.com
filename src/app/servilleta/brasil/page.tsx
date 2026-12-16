/**
 * Copyright © 2026 CreaTuActivo.com
 * Ruta: /servilleta/brasil
 *
 * La Presentación para Brasil (Director, 6 dic 2026; aprobada el 10 dic): el mismo deck de
 * /servilleta en portugués de Brasil, que se reconoce en esta dirección
 * (`paisDeRuta`). Cambia lo que es de allá: las cifras del dolor (ANBIMA · Datafolha
 * e INSS), los reales, la línea Trufado (sin Ganoderma), los paquetes ESP del folleto
 * 2026 y la guía en texto (GuiaPlanServilletaBR.tsx). Sin video: el de Colombia
 * habla español.
 *
 * Indexada, con su hreflang (`IDIOMAS_SERVILLETA`), en el botón de país del deck, y
 * la abre el enlace del socio que comparte para Brasil (`paisServilleta`).
 *
 * Es una ruta fija, así que gana sobre /servilleta/[constructorId].
 */

import type { Metadata } from 'next';
import Presentacion from '../page';
import { imagenesPresentacion } from '../og';
import { IDIOMAS_SERVILLETA, RUTA_SERVILLETA } from '@/lib/servilleta-pais';

const TITULO = 'Plano guardanapo Gano Excel no Brasil: apresentação 2026';
const DESCRIPCION =
  'A apresentação do negócio com a Gano Excel no Brasil, em reais, com um simulador do plano de compensação. Pela CreaTuActivo, distribuidores independentes.';
const URL_PAGINA = `https://creatuactivo.com${RUTA_SERVILLETA.BR}`;

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRIPCION,
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    title: TITULO,
    url: URL_PAGINA,
    description: DESCRIPCION,
    type: 'website',
    locale: 'pt_BR',
    siteName: 'CreaTuActivo',
    images: imagenesPresentacion('BR'),
  },
  twitter: {
    card: 'summary_large_image',
    title: TITULO,
    description: 'A apresentação do negócio com a Gano Excel no Brasil, pela CreaTuActivo, distribuidores independentes.',
  },
  alternates: {
    canonical: RUTA_SERVILLETA.BR,
    languages: IDIOMAS_SERVILLETA,
  },
};

export default function ServilletaBrasil() {
  return <Presentacion />;
}
