import { useState } from 'react';
import { ArrowRight, CheckCircle2, FileText, Layers } from 'lucide-react';
import { DOCUMENT_BLUEPRINTS } from '../data/documentsData';
import { GENERATED_ASSETS } from '../data/assets';
import { WordSimState } from '../types';
import { SimulatedWordTable } from './SimulatedWordTable';

interface DocumentTemplatesStudioProps {
  onLoadInSimulator: (preset: WordSimState, docTitle: string) => void;
}

export function DocumentTemplatesStudio({
  onLoadInSimulator,
}: DocumentTemplatesStudioProps) {
  const [selectedId, setSelectedId] = useState<string>(DOCUMENT_BLUEPRINTS[0].id);
  const activeDoc =
    DOCUMENT_BLUEPRINTS.find((d) => d.id === selectedId) ?? DOCUMENT_BLUEPRINTS[0];
  const sim = activeDoc.simPreset;

  const isHorizontal = sim.orientation === 'horizontal';
  const isOficio = sim.paperSize === 'oficio';

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 pb-16">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 space-y-2 max-w-3xl">
        <div className="text-xs font-semibold text-[#185ABD]">
          Biblioteca Práctica de Documentos Reales · {DOCUMENT_BLUEPRINTS.length} Modelos Profesionales
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Cómo crear Cartas, Memorandos, Hojas de Vida, Cotizaciones, Inventarios y Más
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Explora las especificaciones exactas de papel, márgenes, tipografía y partes obligatorias
          de cada documento. Haz clic en cualquier modelo y cárgalo directamente en el Simulador de
          Word para editarlo y experimentar.
        </p>
      </div>

      {/* Document Type Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {DOCUMENT_BLUEPRINTS.map((doc) => {
          const isSelected = doc.id === activeDoc.id;
          return (
            <button
              key={doc.id}
              type="button"
              onClick={() => setSelectedId(doc.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                isSelected
                  ? 'bg-[#185ABD] text-white border-[#185ABD]'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              {doc.title}
            </button>
          );
        })}
      </div>

      {/* Two-Zone Blueprint + Live Document Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 7 cols: Live Visual Paper Preview + Specs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-200/70 border border-slate-300 rounded-xl p-5 sm:p-8 flex flex-col items-center">
            <div className="w-full flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 mb-4">
              <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-[#185ABD]" />
                Vista previa realista en Word
              </span>
              <span className="font-mono text-[11px]">
                {activeDoc.paperSpec} · {isHorizontal ? 'Horizontal' : 'Vertical'}
              </span>
            </div>

            {/* Scaled Realistic Document Sheet */}
            <div
              className={`relative bg-white shadow-md border border-slate-300 w-full transition-all overflow-hidden ${
                isHorizontal
                  ? 'max-w-[660px] min-h-[400px]'
                  : isOficio
                  ? 'max-w-[520px] min-h-[640px]'
                  : 'max-w-[520px] min-h-[540px]'
              }`}
              style={{
                backgroundColor: sim.pageColor,
                fontFamily: sim.fontFamily,
              }}
            >
              {/* Full-page Photo Behind Text */}
              {sim.bgPhotoEnabled && (
                <div
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                  style={{ opacity: (sim.bgPhotoOpacity ?? 20) / 100 }}
                >
                  <img
                    src={GENERATED_ASSETS.heroWorkspace}
                    alt="Imagen de fondo detrás del texto"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Watermark Overlay inside simulated Word page */}
              {sim.watermarkType === 'image' && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-15">
                  <img
                    src={GENERATED_ASSETS.watermarkEmblem}
                    alt="Marca de agua institucional"
                    referrerPolicy="no-referrer"
                    className="w-60 h-60 object-contain"
                  />
                </div>
              )}
              {sim.watermarkType === 'text' && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl sm:text-5xl font-bold tracking-[0.25em] text-slate-400/25 -rotate-35 select-none">
                    {sim.watermarkText}
                  </span>
                </div>
              )}

              {/* Inner Border if configured */}
              <div
                className={`relative z-10 h-full flex flex-col justify-between ${
                  sim.margins === 'estrecho' ? 'p-5 sm:p-6' : 'p-7 sm:p-9'
                } ${
                  sim.pageBorder === 'institutional'
                    ? 'm-3 border-4 border-double border-[#185ABD]'
                    : sim.pageBorder === 'double'
                    ? 'm-3 border-4 border-double border-slate-700'
                    : sim.pageBorder === 'simple'
                    ? 'm-3 border border-slate-700'
                    : ''
                }`}
              >
                {/* Header */}
                {(sim.headerEnabled || sim.pageNumberPos === 'top-right') && (
                  <div className="pb-2 mb-4 border-b border-slate-200 flex items-center justify-between text-[10px] text-slate-500">
                    <span>{sim.headerEnabled ? sim.headerText : ''}</span>
                    {sim.pageNumberPos === 'top-right' && (
                      <span className="font-mono font-semibold text-slate-700">
                        {sim.currentPagePreview}
                      </span>
                    )}
                  </div>
                )}

                {/* Document Body */}
                <div className="flex-1 space-y-3">
                  <div
                    className={`text-slate-900 leading-snug ${
                      sim.boldTitle ? 'font-bold' : 'font-normal'
                    } ${sim.underlineTitle ? 'underline' : ''}`}
                    style={{
                      textAlign: sim.titleAlign,
                      fontSize: `${Math.min(sim.fontSize + 4, 18)}px`,
                    }}
                  >
                    {sim.title}
                  </div>

                  {sim.subtitle && (
                    <div
                      className={`text-[11px] text-slate-600 ${
                        sim.italicSubtitle ? 'italic' : ''
                      }`}
                      style={{ textAlign: sim.titleAlign }}
                    >
                      {sim.subtitle}
                    </div>
                  )}

                  {sim.showSamplePhoto && (
                    <div className="my-2 rounded overflow-hidden border border-slate-200 relative">
                      <img
                        src={GENERATED_ASSETS.newsletterPhoto}
                        alt="Fotografía editorial del documento"
                        referrerPolicy="no-referrer"
                        className="w-full h-36 object-cover"
                      />
                      {sim.photoTextOverlay && (
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/40 to-transparent flex flex-col justify-end p-3 text-white">
                          <div className="font-bold text-xs tracking-wide">
                            {sim.photoTextOverlayTitle}
                          </div>
                          {sim.photoTextOverlayBody && (
                            <div className="text-[10px] text-slate-200 leading-snug mt-0.5">
                              {sim.photoTextOverlayBody}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  <div
                    className={`space-y-2.5 text-slate-800 ${
                      sim.columns === 2
                        ? 'word-columns-2'
                        : sim.columns === 3
                        ? 'word-columns-3'
                        : ''
                    } ${sim.columnDivider && sim.columns > 1 ? 'word-columns-divider' : ''}`}
                    style={{
                      textAlign: sim.textAlign,
                      lineHeight: sim.lineSpacing,
                      fontSize: `${Math.max(10.5, sim.fontSize - 0.5)}px`,
                    }}
                  >
                    {sim.bodyParagraphs.map((p, idx) => (
                      <p key={idx} className={sim.dropCap && idx === 0 ? 'word-drop-cap' : ''}>
                        {p}
                      </p>
                    ))}
                  </div>

                  {sim.showSampleTable && <SimulatedWordTable doc={sim} compact />}

                  {sim.listItems.length > 0 && (
                    <ul className="pt-1 space-y-1 text-[11px] text-slate-800 pl-2">
                      {sim.listItems.map((item, i) => {
                        const ml = ['1.', '1.1', '1.2', '2.', '2.1'];
                        const sub = sim.listStyle === 'multilevel' && (i === 1 || i === 2 || i === 4);
                        return (
                          <li key={i} className={`flex items-start gap-2 ${sub ? 'pl-4' : ''}`}>
                            <span className="font-mono text-[#185ABD] shrink-0">
                              {sim.listStyle === 'multilevel'
                                ? ml[i] ?? `${i + 1}.`
                                : sim.listStyle === 'decimal'
                                ? `${i + 1}.`
                                : sim.listStyle === 'check'
                                ? '✓'
                                : sim.listStyle === 'square'
                                ? '■'
                                : '•'}
                            </span>
                            <span>{item}</span>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>

                {/* Footer */}
                {(sim.footerEnabled ||
                  sim.pageNumberPos === 'bottom-center' ||
                  sim.pageNumberPos === 'bottom-right') && (
                  <div className="pt-2 mt-4 border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-500">
                    <span>{sim.footerEnabled ? sim.footerText : ''}</span>
                    {(sim.pageNumberPos === 'bottom-center' ||
                      sim.pageNumberPos === 'bottom-right') && (
                      <span className="font-mono font-semibold text-slate-700">
                        Pág. {sim.currentPagePreview}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Exact Specifications Grid */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 grid grid-cols-2 gap-4">
            <div>
              <div className="text-xs text-slate-500">Tamaño de papel</div>
              <div className="mt-0.5 text-sm font-semibold text-slate-900 font-mono">
                {activeDoc.paperSpec}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Márgenes recomendados</div>
              <div className="mt-0.5 text-sm font-semibold text-slate-900">
                {activeDoc.marginsSpec}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Tipografía estándar</div>
              <div className="mt-0.5 text-sm font-semibold text-slate-900">
                {activeDoc.fontSpec}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Diagramación</div>
              <div className="mt-0.5 text-sm font-semibold text-slate-900">
                {activeDoc.spacingSpec}
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 cols: Anatomy & Step-by-step creation */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div>
              <div className="text-xs font-medium text-slate-500">{activeDoc.category}</div>
              <h2 className="mt-1 text-2xl font-bold text-slate-900">{activeDoc.title}</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{activeDoc.summary}</p>
            </div>

            <button
              type="button"
              onClick={() => onLoadInSimulator(activeDoc.simPreset, activeDoc.title)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#185ABD] hover:bg-[#103F91] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Abrir este modelo en el Simulador de Word
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Mandatory Parts */}
            <div className="pt-4 border-t border-slate-200 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#185ABD]" />
                Estructura y partes obligatorias
              </h3>
              <ul className="space-y-2.5">
                {activeDoc.parts.map((part) => (
                  <li key={part.name} className="text-xs leading-relaxed">
                    <span className="font-semibold text-slate-900">{part.name}: </span>
                    <span className="text-slate-600">{part.detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Step-by-Step Creation */}
            <div className="pt-4 border-t border-slate-200 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Cómo hacerlo paso a paso en Word
              </h3>
              <ol className="space-y-2.5">
                {activeDoc.steps.map((step, i) => (
                  <li key={step} className="flex items-start gap-2.5 text-xs text-slate-700">
                    <span className="w-5 h-5 rounded bg-[#EFF6FF] text-[#185ABD] font-mono font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
