'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);
  // En la Presentación (/servilleta y sus países), una sola franja baja (Director, 6 dic
  // 2026): en el teléfono el aviso de dos pisos tapaba el pie de todas las pantallas.
  const ruta = usePathname();
  const compacto = ruta?.startsWith('/servilleta') ?? false;
  // La Presentación de Brasil (6 dic 2026) va en portugués: el aviso también.
  const pt = ruta?.startsWith('/servilleta/brasil') ?? false;

  useEffect(() => {
    // Verificar si el usuario ya dio consentimiento
    const consent = localStorage.getItem('cookie_consent');
    if (!consent) {
      // Mostrar banner después de 1 segundo (mejor UX)
      setTimeout(() => setShowBanner(true), 1000);
    }
  }, []);

  // Mientras el aviso está a la vista, publica su altura en --alto-aviso-cookies y
  // los orbes (WhatsAppOrb, UnifiedQueswaOrb) se suben esa distancia (8 oct 2026).
  // En celular el orbe, que va en una capa más alta, tapaba la esquina superior
  // derecha de «Aceptar»: un toque ahí abría WhatsApp en vez de aceptar.
  useEffect(() => {
    const raiz = document.documentElement;
    const el = bannerRef.current;
    if (!showBanner || !el) {
      raiz.style.removeProperty('--alto-aviso-cookies');
      return;
    }
    const medir = () => raiz.style.setProperty('--alto-aviso-cookies', `${el.offsetHeight}px`);
    medir();
    const observador = new ResizeObserver(medir);
    observador.observe(el);
    return () => {
      observador.disconnect();
      raiz.style.removeProperty('--alto-aviso-cookies');
    };
  }, [showBanner]);

  const handleAccept = () => {
    localStorage.setItem('cookie_consent', 'accepted');
    localStorage.setItem('cookie_consent_date', new Date().toISOString());
    setShowBanner(false);
  };

  const handleReject = () => {
    localStorage.setItem('cookie_consent', 'rejected');
    localStorage.setItem('cookie_consent_date', new Date().toISOString());
    setShowBanner(false);

    // Opcional: Deshabilitar tracking si rechaza
    if (typeof window !== 'undefined' && (window as any).FrameworkIAA) {
      (window as any).FrameworkIAA.trackingEnabled = false;
    }
  };

  if (!showBanner) return null;

  return (
    <div
      ref={bannerRef}
      data-cookie-banner
      className="fixed bottom-0 left-0 right-0 z-50 shadow-lg"
      style={{
        background: 'rgba(22, 24, 29, 0.97)',
        backdropFilter: 'blur(12px)',
        borderTop: '1px solid rgba(229, 194, 121, 0.15)',
      }}
    >
      <div className={`max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 ${compacto ? 'py-1.5 sm:py-2' : 'py-2 sm:py-3'}`}>
        <div className={`flex ${compacto ? 'flex-row items-center' : 'flex-col sm:flex-row items-start sm:items-center'} justify-between gap-2 sm:gap-4`}>
          {/* Texto */}
          <div className={`flex-1 ${compacto ? 'text-[11px] sm:text-xs' : 'text-xs sm:text-sm'}`} style={{ color: '#A3A3A3' }}>
            {compacto ? (
              <p className="leading-tight">
                Usamos cookies.{' '}
                <Link href="/privacidad" className="underline" style={{ color: '#E5C279' }} target="_blank">
                  {pt ? 'Privacidade' : 'Privacidad'}
                </Link>
              </p>
            ) : (
            <p className="leading-tight">
              <Link
                href="/privacidad"
                className="underline"
                style={{ color: '#E5C279' }}
                target="_blank"
              >
                Política de Privacidad
              </Link>
              {' — '}Usamos cookies para mejorar su experiencia.
            </p>
            )}
          </div>

          {/* Botones */}
          <div className={`flex gap-2 shrink-0 ${compacto ? '' : 'w-full sm:w-auto'}`}>
            <button
              onClick={handleReject}
              className={`${compacto ? 'px-3 py-1 text-[11px] sm:text-xs' : 'flex-1 sm:flex-none px-4 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm'} font-medium transition-colors`}
              style={{
                color: 'var(--color-titanium)',
                background: 'transparent',
                border: '1px solid var(--color-titanium-muted)',
                borderRadius: 'var(--radius-action)',
              }}
            >
              {pt ? 'Recusar' : 'Rechazar'}
            </button>
            <button
              onClick={handleAccept}
              className={`${compacto ? 'px-3.5 py-1 text-[11px] sm:text-xs' : 'flex-1 sm:flex-none px-5 sm:px-7 py-1.5 sm:py-2 text-xs sm:text-sm'} font-bold transition-all`}
              style={{
                background: 'var(--color-bg-elevated)',
                color: 'var(--color-brand)',
                fontFamily: 'var(--font-sans)',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                borderRadius: 'var(--radius-action)',
                border: '1px solid var(--color-brand)',
              }}
            >
              {pt ? 'Aceitar' : 'Aceptar'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
