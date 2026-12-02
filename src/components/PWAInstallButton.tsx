import { useState } from 'react';
import {
  Smartphone,
  Download,
  X,
  Share,
  MoreVertical,
  PlusSquare,
  Check,
  Copy,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'hero' | 'compact';
}

export function PWAInstallButton({ variant = 'hero' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [activePlatform, setActivePlatform] = useState<'android' | 'ios'>(isIOS ? 'ios' : 'android');
  const [copiedLink, setCopiedLink] = useState(false);

  if (isInstalled) return null;

  const handleClick = async () => {
    if (isInstallable) {
      const result = await install();
      if (result === 'accepted') return;
    }
    setActivePlatform(isIOS ? 'ios' : 'android');
    setShowGuideModal(true);
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  return (
    <>
      {variant === 'hero' ? (
        <button
          type="button"
          onClick={handleClick}
          className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-[#EFF6FF] hover:bg-blue-100 text-[#103F91] border border-blue-200 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <img
            src="/pwa-192x192.png"
            alt="Icono de AulaWord"
            className="w-5 h-5 rounded object-cover shrink-0"
          />
          <span>Instalar App en Celular</span>
          <Smartphone className="w-4 h-4 text-[#185ABD] shrink-0" />
        </button>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#EFF6FF] hover:bg-blue-100 text-[#185ABD] border border-blue-200 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span>Instalar en celular</span>
        </button>
      )}

      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-title"
          onClick={() => setShowGuideModal(false)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-200 bg-slate-50">
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-center shrink-0">
                  <img
                    src="/pwa-192x192.png"
                    alt="Icono móvil de AulaWord"
                    className="w-14 h-14 rounded-2xl shadow-md border border-slate-200"
                  />
                  <span className="mt-1 text-[10px] font-semibold text-slate-600">AulaWord</span>
                </div>
                <div>
                  <h2
                    id="pwa-install-title"
                    className="text-lg font-bold text-slate-900 leading-snug"
                  >
                    Instala AulaWord en tu celular
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                    Quedará en tu pantalla de inicio con el ícono azul de Word y funcionará en
                    pantalla completa incluso sin conexión.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                aria-label="Cerrar instrucciones de instalación"
                className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 rounded-lg transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Platform Switcher */}
            <div className="px-6 pt-5">
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => setActivePlatform('android')}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    activePlatform === 'android'
                      ? 'bg-white text-[#185ABD] shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Android (Google Chrome)
                </button>
                <button
                  type="button"
                  onClick={() => setActivePlatform('ios')}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    activePlatform === 'ios'
                      ? 'bg-white text-[#185ABD] shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  iPhone / iPad (Safari)
                </button>
              </div>
            </div>

            {/* Steps */}
            <div className="px-6 py-5 space-y-4">
              {activePlatform === 'android' ? (
                <ol className="space-y-3.5 text-sm text-slate-700">
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-[#EFF6FF] text-[#185ABD] font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </span>
                    <p className="leading-relaxed">
                      Abre el enlace de <strong>AulaWord</strong> en{' '}
                      <strong>Google Chrome</strong> en tu teléfono Android.
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-[#EFF6FF] text-[#185ABD] font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </span>
                    <p className="leading-relaxed">
                      Toca el menú de los tres puntos{' '}
                      <MoreVertical className="inline w-4 h-4 text-slate-900 align-text-bottom" />{' '}
                      en la esquina superior derecha de Chrome.
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-[#EFF6FF] text-[#185ABD] font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      3
                    </span>
                    <p className="leading-relaxed">
                      Selecciona <strong>“Instalar aplicación”</strong> o{' '}
                      <strong>“Agregar a la pantalla principal”</strong> y confirma en{' '}
                      <strong>Instalar</strong>. El ícono azul de Word aparecerá junto a tus demás
                      apps.
                    </p>
                  </li>
                </ol>
              ) : (
                <ol className="space-y-3.5 text-sm text-slate-700">
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-[#EFF6FF] text-[#185ABD] font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </span>
                    <p className="leading-relaxed">
                      Abre el enlace de <strong>AulaWord</strong> usando el navegador{' '}
                      <strong>Safari</strong> en tu iPhone o iPad.
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-[#EFF6FF] text-[#185ABD] font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </span>
                    <p className="leading-relaxed">
                      Toca el botón <strong>Compartir</strong>{' '}
                      <Share className="inline w-4 h-4 text-[#185ABD] align-text-bottom" /> en la
                      barra inferior de Safari.
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-[#EFF6FF] text-[#185ABD] font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      3
                    </span>
                    <p className="leading-relaxed">
                      Desliza hacia abajo, elige{' '}
                      <strong>
                        <PlusSquare className="inline w-4 h-4 text-slate-800 align-text-bottom mr-1" />
                        Agregar a inicio
                      </strong>{' '}
                      y pulsa <strong>Agregar</strong> en la esquina superior derecha.
                    </p>
                  </li>
                </ol>
              )}

              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="inline-flex items-center gap-2 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Enlace copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-slate-600" />
                      <span>Copiar enlace para abrir en el celular</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setShowGuideModal(false)}
                  className="px-4 py-2 bg-[#185ABD] hover:bg-[#103F91] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Entendido
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
