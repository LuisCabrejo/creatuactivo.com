'use client';
/**
 * Copyright © 2026 CreaTuActivo.com
 *
 * /mi-dispositivo?c={constructor_id}&f={firma} — marca la ficha de este navegador
 * como dispositivo del socio. Ver src/lib/dispositivo-socio.ts.
 *
 * La huella la pone tracking.js, y la ficha nace unos instantes después de cargar
 * (la llamada va diferida): por eso se espera la huella y se reintenta mientras
 * la ruta responda «sin ficha». ⚠️ Mientras tanto, tracking.js deja en
 * FrameworkIAA una huella PROVISIONAL (`pending_…`) en un navegador nuevo: esa no
 * tiene ficha nunca, así que se espera la real (13 oct 2026; antes la marca
 * fallaba la primera vez en cualquier navegador recién estrenado).
 *
 * &destino= (13 oct 2026) — el botón «Abrir» de Centro de Expansión → Enlaces en
 * queswa.app pasa por aquí: marca el dispositivo y sigue a la página con el ?ref
 * del socio (la presentación, el catálogo o la Home), para que la mire sin que la
 * campanita le avise de sí mismo. Se sigue SIEMPRE, salga como salga la marca: lo
 * que el socio quiere es ver la página. `location.replace` saca la firma del
 * historial, y la barra de direcciones queda con el enlace normal (si lo copia y
 * lo comparte, no silencia a nadie). Lista cerrada: un destino libre volvería esta
 * página un redirector abierto. Las rutas son las mismas del DESTINO_MAP de
 * [slug]/[destino]; un destino nuevo se agrega aquí ANTES que en el Dashboard
 * (`ArsenalItem.abrir` en queswa.app, src/lib/arsenal.ts).
 */
import { useEffect, useState } from 'react';

type Estado = 'cargando' | 'listo' | 'invalido' | 'fallo';

const DESTINOS: Record<string, { ruta: (constructorId: string) => string; titulo: string }> = {
  presentacion: { ruta: (c) => `/servilleta?ref=${encodeURIComponent(c)}`, titulo: 'Abriendo su presentación…' },
  // La de Estados Unidos (27 nov 2026): el Dashboard la pide cuando el socio comparte para allá.
  'presentacion-us': { ruta: (c) => `/servilleta/estados-unidos?ref=${encodeURIComponent(c)}`, titulo: 'Abriendo su presentación…' },
  // La de Bolivia (6 dic 2026): el Dashboard la pide cuando el socio comparte para allá.
  'presentacion-bo': { ruta: (c) => `/servilleta/bolivia?ref=${encodeURIComponent(c)}`, titulo: 'Abriendo su presentación…' },
  // La de Brasil (10 dic 2026), en portugués: el Dashboard la pide cuando el socio comparte para allá.
  'presentacion-br': { ruta: (c) => `/servilleta/brasil?ref=${encodeURIComponent(c)}`, titulo: 'Abriendo su presentación…' },
  // Chile, Perú, Ecuador y Panamá (13 dic 2026): el Dashboard pide la de cada país cuando el socio comparte para allá.
  'presentacion-cl': { ruta: (c) => `/servilleta/chile?ref=${encodeURIComponent(c)}`, titulo: 'Abriendo su presentación…' },
  'presentacion-pe': { ruta: (c) => `/servilleta/peru?ref=${encodeURIComponent(c)}`, titulo: 'Abriendo su presentación…' },
  'presentacion-ec': { ruta: (c) => `/servilleta/ecuador?ref=${encodeURIComponent(c)}`, titulo: 'Abriendo su presentación…' },
  'presentacion-pa': { ruta: (c) => `/servilleta/panama?ref=${encodeURIComponent(c)}`, titulo: 'Abriendo su presentación…' },
  productos: { ruta: (c) => `/productos/${encodeURIComponent(c)}`, titulo: 'Abriendo su catálogo…' },
  // El catálogo de un país (27 nov 2026): el Dashboard lo pide cuando el socio comparte
  // para un país que no es el de su inscripción en Gano.
  'productos-us': { ruta: (c) => `/productos/${encodeURIComponent(c)}?pais=us`, titulo: 'Abriendo su catálogo…' },
  'productos-co': { ruta: (c) => `/productos/${encodeURIComponent(c)}?pais=co`, titulo: 'Abriendo su catálogo…' },
  // Brasil (6 dic 2026): el Dashboard lo pide cuando el socio comparte para allá.
  'productos-br': { ruta: (c) => `/productos/${encodeURIComponent(c)}?pais=br`, titulo: 'Abriendo su catálogo…' },
  'productos-bo': { ruta: (c) => `/productos/${encodeURIComponent(c)}?pais=bo`, titulo: 'Abriendo su catálogo…' },
  // Chile (7 dic 2026): el Dashboard lo pide cuando el socio comparte para allá.
  'productos-cl': { ruta: (c) => `/productos/${encodeURIComponent(c)}?pais=cl`, titulo: 'Abriendo su catálogo…' },
  // Perú (12 dic 2026): el Dashboard lo pide cuando el socio comparte para allá.
  'productos-pe': { ruta: (c) => `/productos/${encodeURIComponent(c)}?pais=pe`, titulo: 'Abriendo su catálogo…' },
  // Ecuador (13 dic 2026): el Dashboard lo pide cuando el socio comparte para allá.
  'productos-ec': { ruta: (c) => `/productos/${encodeURIComponent(c)}?pais=ec`, titulo: 'Abriendo su catálogo…' },
  // Panamá (13 dic 2026): el Dashboard lo pide cuando el socio comparte para allá.
  'productos-pa': { ruta: (c) => `/productos/${encodeURIComponent(c)}?pais=pa`, titulo: 'Abriendo su catálogo…' },
  home: { ruta: (c) => `/?ref=${encodeURIComponent(c)}`, titulo: 'Abriendo CreaTuActivo.com…' },
};
/** Con destino, a los 10 s se sigue aunque la marca no haya terminado. */
const TOPE_DESTINO_MS = 10_000;

export default function MiDispositivoPage() {
  const [estado, setEstado] = useState<Estado>('cargando');
  const [tituloDestino, setTituloDestino] = useState<string | null>(null);

  useEffect(() => {
    let cancelado = false;
    const esperar = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const url = new URL(window.location.href);
    const c = url.searchParams.get('c');
    const f = url.searchParams.get('f');
    const clave = url.searchParams.get('destino');
    const aDestino = clave && Object.prototype.hasOwnProperty.call(DESTINOS, clave) ? DESTINOS[clave] : null;
    const destino = aDestino && c ? aDestino.ruta(c.trim().toLowerCase()) : null;
    if (destino && aDestino) setTituloDestino(aDestino.titulo);
    let siguio = false;
    const seguir = () => {
      if (!destino || siguio || cancelado) return false;
      siguio = true;
      window.location.replace(destino);
      return true;
    };
    const terminar = (e: Estado) => { if (!cancelado && !seguir()) setEstado(e); };
    const tope = destino ? setTimeout(seguir, TOPE_DESTINO_MS) : null;

    (async () => {
      if (!c || !f) { terminar('invalido'); return; }

      let fingerprint: string | undefined;
      for (let i = 0; i < 40 && !fingerprint && !cancelado; i++) {
        const huella = (window as unknown as { FrameworkIAA?: { fingerprint?: unknown } }).FrameworkIAA?.fingerprint;
        if (typeof huella === 'string' && huella && !huella.startsWith('pending_')) fingerprint = huella;
        else await esperar(250);
      }
      if (!fingerprint) { terminar('fallo'); return; }

      for (let intento = 0; intento < 6 && !cancelado; intento++) {
        try {
          const r = await fetch('/api/dispositivo-socio', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ fingerprint, c, f }),
          });
          if (r.ok) { terminar('listo'); return; }
          if (r.status === 403 || r.status === 400) { terminar('invalido'); return; }
        } catch { /* se reintenta */ }
        await esperar(1500);
      }
      terminar('fallo');
    })();
    return () => { cancelado = true; if (tope) clearTimeout(tope); };
  }, []);

  const textos: Record<Estado, { titulo: string; cuerpo: string[] }> = {
    cargando: { titulo: 'Un momento…', cuerpo: [] },
    listo: {
      titulo: 'Listo: este dispositivo es suyo',
      cuerpo: [
        'Desde aquí puede abrir sus enlaces y su presentación sin que la campanita le avise de usted mismo.',
        'Abra este enlace una vez en cada teléfono o computador que use. Si borra los datos del navegador, ábralo de nuevo.',
      ],
    },
    invalido: {
      titulo: 'Este enlace no es válido',
      cuerpo: ['Pídalo de nuevo: tiene que ser el que corresponde a su cuenta.'],
    },
    fallo: {
      titulo: 'No se pudo marcar este dispositivo',
      cuerpo: ['Recargue la página en un momento.'],
    },
  };
  const t = tituloDestino && estado === 'cargando' ? { titulo: tituloDestino, cuerpo: [] } : textos[estado];

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--color-bg-primary)',
        color: 'var(--color-text-primary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 16px',
      }}
    >
      <div style={{ maxWidth: 520, width: '100%' }}>
        <p style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 12, letterSpacing: '0.18em', color: 'var(--color-data)', textTransform: 'uppercase', marginBottom: 16 }}>
          CreaTuActivo.com
        </p>
        <h1 style={{ fontSize: 28, lineHeight: 1.2, fontWeight: 600, color: estado === 'listo' ? 'var(--color-brand)' : 'var(--color-text-primary)', marginBottom: 20 }}>
          {t.titulo}
        </h1>
        {t.cuerpo.map((p) => (
          <p key={p} style={{ fontSize: 17, lineHeight: 1.6, marginBottom: 14, color: 'var(--color-text-body)' }}>{p}</p>
        ))}
      </div>
    </div>
  );
}
