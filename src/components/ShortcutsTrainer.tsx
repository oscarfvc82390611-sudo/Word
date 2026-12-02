import { useState, useEffect, useMemo } from 'react';
import {
  Search,
  CheckCircle2,
  RotateCcw,
  Play,
  Keyboard,
  ArrowRight,
  Award,
} from 'lucide-react';
import { WORD_SHORTCUTS } from '../data/shortcutsData';
import { ShortcutCategory, WordShortcut } from '../types';

interface ShortcutsTrainerProps {
  masteredShortcuts: string[];
  onMarkMastered: (shortcutId: string) => void;
}

const CATEGORIES: ('Todos' | ShortcutCategory)[] = [
  'Todos',
  'Archivo',
  'Edición',
  'Formato de texto',
  'Párrafo y alineación',
  'Navegación y saltos',
  'Revisión y estilos',
];

const VIRTUAL_KEYS_PRIMARY = ['Ctrl', 'Mayús', 'Alt'];
const VIRTUAL_KEYS_LETTERS = [
  'A', 'B', 'C', 'D', 'E', 'G', 'H', 'J', 'K', 'L', 'N', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'X', 'Y', 'Z',
];
const VIRTUAL_KEYS_SPECIAL = ['1', '2', '5', 'F3', 'F7', 'F12', 'Enter', 'Espacio', '>', '<', '=', '+'];

export function ShortcutsTrainer({
  masteredShortcuts,
  onMarkMastered,
}: ShortcutsTrainerProps) {
  const [mode, setMode] = useState<'catalogo' | 'gimnasio'>('catalogo');
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | ShortcutCategory>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDemoId, setActiveDemoId] = useState<string>(WORD_SHORTCUTS[14].id); // Ctrl+N Negrita
  const [demoApplied, setDemoApplied] = useState(true);

  // Gym Challenge State
  const [gymIndex, setGymIndex] = useState(0);
  const [selectedVirtualKeys, setSelectedVirtualKeys] = useState<string[]>([]);
  const [gymFeedback, setGymFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showHint, setShowHint] = useState(false);

  const filteredShortcuts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return WORD_SHORTCUTS.filter((sc) => {
      const catMatch = selectedCategory === 'Todos' || sc.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        sc.action.toLowerCase().includes(q) ||
        sc.description.toLowerCase().includes(q) ||
        sc.keysEs.join('+').toLowerCase().includes(q) ||
        (sc.keysEn && sc.keysEn.join('+').toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const activeDemo: WordShortcut =
    WORD_SHORTCUTS.find((s) => s.id === activeDemoId) ?? WORD_SHORTCUTS[0];

  const currentGymShortcut = WORD_SHORTCUTS[gymIndex % WORD_SHORTCUTS.length];

  // Physical keyboard listener in Gym Mode (safely ignores browser-hijacked ones gracefully while catching normal combos)
  useEffect(() => {
    if (mode !== 'gimnasio') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Control' || e.key === 'Shift' || e.key === 'Alt') return;

      const pressed: string[] = [];
      if (e.ctrlKey || e.metaKey) pressed.push('Ctrl');
      if (e.altKey) pressed.push('Alt');
      if (e.shiftKey) pressed.push('Mayús');

      let mainKey = e.key;
      if (mainKey === ' ') mainKey = 'Espacio';
      else if (mainKey.length === 1) mainKey = mainKey.toUpperCase();
      pressed.push(mainKey);

      const expected = currentGymShortcut.keysEs;
      if (
        pressed.length === expected.length &&
        expected.every((k) => pressed.includes(k))
      ) {
        e.preventDefault();
        setSelectedVirtualKeys(expected);
        setGymFeedback('correct');
        onMarkMastered(currentGymShortcut.id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mode, currentGymShortcut, onMarkMastered]);

  const toggleVirtualKey = (key: string) => {
    setGymFeedback('idle');
    setSelectedVirtualKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const verifyVirtualCombo = () => {
    const expected = currentGymShortcut.keysEs;
    const isMatch =
      selectedVirtualKeys.length === expected.length &&
      expected.every((k) => selectedVirtualKeys.includes(k));

    if (isMatch) {
      setGymFeedback('correct');
      onMarkMastered(currentGymShortcut.id);
    } else {
      setGymFeedback('wrong');
    }
  };

  const nextGymChallenge = () => {
    setGymIndex((prev) => (prev + 1) % WORD_SHORTCUTS.length);
    setSelectedVirtualKeys([]);
    setGymFeedback('idle');
    setShowHint(false);
  };

  const renderLiveDemoCanvas = (sc: WordShortcut, applied: boolean) => {
    switch (sc.demoEffect) {
      case 'bold':
        return (
          <p className="text-sm text-slate-800">
            <span className={applied ? 'font-extrabold text-slate-950' : 'font-normal'}>
              Asunto:
            </span>{' '}
            Solicitud de certificación laboral para trámite bancario.
          </p>
        );
      case 'italic':
        return (
          <p className="text-sm text-slate-800">
            Según el manual{' '}
            <span className={applied ? 'italic text-[#185ABD]' : ''}>
              Productividad Digital 2026
            </span>
            , los estilos ahorran 40% del tiempo.
          </p>
        );
      case 'underline':
        return (
          <p className="text-sm text-slate-800">
            <span className={applied ? 'underline decoration-[#185ABD] decoration-2' : ''}>
              Cláusula Quinta:
            </span>{' '}
            Vigencia del acuerdo comercial.
          </p>
        );
      case 'uppercase':
        return (
          <p className="text-sm font-semibold text-slate-900">
            {applied
              ? 'MEMORANDO INTERNO DE COORDINACIÓN'
              : 'memorando interno de coordinación'}
          </p>
        );
      case 'center':
        return (
          <p
            className={`text-sm font-bold text-slate-900 transition-all ${
              applied ? 'text-center' : 'text-left'
            }`}
          >
            CERTIFICADO DE PARTICIPACIÓN
          </p>
        );
      case 'right':
        return (
          <p
            className={`text-sm text-slate-800 transition-all ${
              applied ? 'text-right' : 'text-left'
            }`}
          >
            Medellín, 12 de octubre de 2026
          </p>
        );
      case 'left':
        return (
          <p
            className={`text-sm text-slate-800 transition-all ${
              applied ? 'text-left' : 'text-center'
            }`}
          >
            Señores Dirección Administrativa · Ciudad
          </p>
        );
      case 'justify':
        return (
          <p
            className={`text-xs text-slate-800 leading-relaxed ${
              applied ? 'text-justify' : 'text-left'
            }`}
          >
            La alineación justificada distribuye los espacios entre palabras para que tanto el
            margen izquierdo como el margen derecho formen líneas verticales limpias y uniformes en
            todo el bloque del documento oficial.
          </p>
        );
      case 'spacing15':
      case 'spacing2':
        return (
          <p
            className="text-xs text-slate-800"
            style={{ lineHeight: applied ? (sc.demoEffect === 'spacing2' ? 2.1 : 1.6) : 1.1 }}
          >
            El interlineado adecuado evita la fatiga visual en informes largos y cartas formales.
            Observa cómo las líneas ganan espacio vertical de manera uniforme sin insertar renglones
            vacíos manuales.
          </p>
        );
      case 'bullets':
        return applied ? (
          <ul className="list-disc pl-5 text-xs text-slate-800 space-y-1">
            <li>Gestión documental y redacción ejecutiva</li>
            <li>Diseño de informes con Normas APA</li>
            <li>Combinar correspondencia con Excel</li>
          </ul>
        ) : (
          <div className="text-xs text-slate-800 space-y-1">
            <div>Gestión documental y redacción ejecutiva</div>
            <div>Diseño de informes con Normas APA</div>
            <div>Combinar correspondencia con Excel</div>
          </div>
        );
      case 'selectAll':
        return (
          <div
            className={`text-xs space-y-1 p-2 rounded transition-colors ${
              applied ? 'bg-[#185ABD]/20 text-slate-950' : 'text-slate-700'
            }`}
          >
            <p className="font-bold">Informe General de Operaciones</p>
            <p>Todo el documento (títulos, párrafos y listas) queda seleccionado al instante.</p>
          </div>
        );
      case 'fontLarger':
        return (
          <p
            className={`font-bold text-slate-900 transition-all ${
              applied ? 'text-xl' : 'text-xs'
            }`}
          >
            INFORME ANUAL DE RESULTADOS
          </p>
        );
      case 'fontSmaller':
        return (
          <p className={`text-slate-700 transition-all ${applied ? 'text-[10px]' : 'text-sm'}`}>
            Figura 1. Biblioteca Universitaria — Fotografía de archivo institucional.
          </p>
        );
      case 'clearFormat':
        return applied ? (
          <p className="text-sm text-slate-800">
            Texto pegado desde internet ahora limpio y uniforme con la fuente del documento.
          </p>
        ) : (
          <p className="text-base italic underline text-purple-700 bg-yellow-100 px-1">
            Texto pegado desde internet con formato desordenado y fondo extraño.
          </p>
        );
      case 'subscript':
        return (
          <p className="text-sm text-slate-900 font-medium">
            Fórmula química del agua: {applied ? <>H<sub>2</sub>O</> : 'H2O'}
          </p>
        );
      case 'superscript':
        return (
          <p className="text-sm text-slate-900 font-medium">
            Superficie total construida: {applied ? <>120 m<sup>2</sup></> : '120 m2'}
          </p>
        );
      case 'indent':
        return (
          <p
            className={`text-xs text-slate-700 transition-all ${
              applied ? 'pl-8' : 'pl-0'
            }`}
          >
            “La claridad documental es la base de toda comunicación organizacional eficiente.”
            (Normas APA, cita en bloque).
          </p>
        );
      case 'heading':
        return (
          <p
            className={
              applied
                ? 'text-lg font-bold text-[#185ABD] border-b border-blue-200 pb-1'
                : 'text-sm text-slate-800'
            }
          >
            1. Introducción y Objetivos del Proyecto
          </p>
        );
      case 'findReplace':
        return (
          <p className="text-xs text-slate-800">
            El informe fue revisado por la coordinadora{' '}
            <span className="px-1 rounded bg-amber-200 font-semibold text-slate-900">
              {applied ? 'Gómez' : 'Gómes'}
            </span>{' '}
            y aprobado por el comité{' '}
            <span className="px-1 rounded bg-amber-200 font-semibold text-slate-900">
              {applied ? 'Gómez' : 'Gómes'}
            </span>
            .
          </p>
        );
      case 'spellcheck':
        return (
          <p className="text-sm text-slate-800">
            Presentamos la{' '}
            {applied ? (
              <span className="font-semibold text-emerald-700">administración</span>
            ) : (
              <span className="underline decoration-wavy decoration-red-500">administracion</span>
            )}{' '}
            del proyecto.
          </p>
        );
      case 'pageBreak':
        return applied ? (
          <div className="space-y-2 text-xs">
            <div className="text-slate-700">Portada finalizada (Página 1)</div>
            <div className="border-t border-dashed border-[#185ABD] text-center text-[10px] font-mono text-[#185ABD] pt-1">
              — Salto limpio aplicado —
            </div>
            <div className="font-semibold text-slate-900">Capítulo 1 (Inicio exacto arriba)</div>
          </div>
        ) : (
          <div className="text-xs text-slate-700 space-y-1">
            <div>Portada finalizada...</div>
            <div>Capítulo 1 pegado justo debajo en la misma hoja.</div>
          </div>
        );
      default:
        return (
          <div className="text-xs text-slate-700">
            {applied ? sc.exampleAfter : sc.exampleBefore}
          </div>
        );
    }
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 pb-16">
      {/* Header + Mode Switch */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-semibold text-[#185ABD]">
            36 Comandos Rápidos de Microsoft Word · Español + Equivalencia Inglés
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Comandos Rápidos con Ejemplos Reales y Gimnasio Práctico
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Cada atajo incluye un ejemplo concreto de Antes, Acción y Resultado, vista interactiva
            en vivo y equivalencia para Office en español e inglés. Cambia al Gimnasio para
            practicar y memorizarlos.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start">
          <button
            type="button"
            onClick={() => setMode('catalogo')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'catalogo'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Catálogo con Ejemplos (36)
          </button>
          <button
            type="button"
            onClick={() => setMode('gimnasio')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'gimnasio'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Gimnasio de Práctica ({masteredShortcuts.length}/{WORD_SHORTCUTS.length})
          </button>
        </div>
      </div>

      {mode === 'catalogo' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 cols: Search, Filter & Full Cards */}
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar atajo (ej. negrita, justificar, Ctrl+L, guardar, viñetas...)"
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#185ABD] focus:ring-2 focus:ring-[#185ABD]/15"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {filteredShortcuts.map((sc) => {
                const isSelected = sc.id === activeDemo.id;
                const isMastered = masteredShortcuts.includes(sc.id);
                return (
                  <div
                    key={sc.id}
                    onClick={() => {
                      setActiveDemoId(sc.id);
                      setDemoApplied(true);
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        setActiveDemoId(sc.id);
                        setDemoApplied(true);
                      }
                    }}
                    className={`bg-white border rounded-xl p-5 transition-colors cursor-pointer space-y-3 ${
                      isSelected
                        ? 'border-[#185ABD] ring-1 ring-[#185ABD]'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="text-[11px] font-medium text-slate-500">
                          {sc.category}
                          {sc.keysEn && sc.keysEn.join('+') !== sc.keysEs.join('+')
                            ? ` · Word Inglés: ${sc.keysEn.join(' + ')}`
                            : ' · Igual en Español e Inglés'}
                          {isMastered ? ' · Dominado' : ''}
                        </div>
                        <h3 className="mt-0.5 text-base font-bold text-slate-900">{sc.action}</h3>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        {sc.keysEs.map((k, idx) => (
                          <span key={k} className="inline-flex items-center gap-1">
                            <kbd className="font-mono text-xs font-semibold px-2.5 py-1 bg-slate-100 border border-slate-300 rounded-md text-slate-900 shadow-[0_1px_0_0_#cbd5e1]">
                              {k}
                            </kbd>
                            {idx < sc.keysEs.length - 1 && (
                              <span className="text-xs text-slate-400 font-bold">+</span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">{sc.description}</p>

                    {/* Mandatory Concrete Example for EVERY Shortcut */}
                    <div className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-3.5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div>
                        <div className="font-semibold text-slate-500 mb-0.5">Antes</div>
                        <div className="text-slate-700 leading-snug">{sc.exampleBefore}</div>
                      </div>
                      <div>
                        <div className="font-semibold text-[#185ABD] mb-0.5">Acción</div>
                        <div className="text-slate-800 font-medium leading-snug">
                          {sc.exampleAction}
                        </div>
                      </div>
                      <div>
                        <div className="font-semibold text-emerald-700 mb-0.5">Resultado</div>
                        <div className="text-slate-800 leading-snug">{sc.exampleAfter}</div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {filteredShortcuts.length === 0 && (
                <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-2">
                  <p className="text-sm font-semibold text-slate-800">
                    No encontramos comandos con "{searchQuery}"
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('Todos');
                    }}
                    className="text-xs font-semibold text-[#185ABD] hover:underline cursor-pointer"
                  >
                    Mostrar todos los 36 comandos rápidos
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right 4 cols: Sticky Interactive Live Demo Box */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-semibold text-[#185ABD] flex items-center gap-1.5">
                  <Play className="w-3.5 h-3.5" />
                  Ejemplo Interactivo en Vivo
                </div>
                <span className="font-mono text-xs font-bold text-slate-900">
                  {activeDemo.keysEs.join(' + ')}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900">{activeDemo.action}</h3>
                <p className="mt-1 text-xs text-slate-600">{activeDemo.description}</p>
              </div>

              {/* Interactive Before/After Word Preview */}
              <div className="border border-slate-300 rounded-lg overflow-hidden">
                <div className="bg-slate-100 border-b border-slate-200 px-3 py-1.5 flex items-center justify-between text-[11px]">
                  <span className="font-medium text-slate-600">
                    Estado: {demoApplied ? 'Después del comando' : 'Antes del comando'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDemoApplied((prev) => !prev)}
                    className="font-semibold text-[#185ABD] hover:underline cursor-pointer"
                  >
                    {demoApplied ? 'Ver Antes' : 'Aplicar Comando'}
                  </button>
                </div>
                <div className="bg-white p-5 min-h-[110px] flex items-center">
                  <div className="w-full">{renderLiveDemoCanvas(activeDemo, demoApplied)}</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setDemoApplied((prev) => !prev);
                  onMarkMastered(activeDemo.id);
                }}
                className="w-full py-2.5 px-4 bg-[#185ABD] hover:bg-[#103F91] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                {demoApplied
                  ? `Revertir ${activeDemo.keysEs.join(' + ')} (Ver Antes)`
                  : `Ejecutar ${activeDemo.keysEs.join(' + ')} ahora`}
              </button>

              <div className="pt-3 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
                <span className="font-semibold text-slate-900">Nota Español vs Inglés: </span>
                En computadores con Office instalado en inglés, algunos atajos cambian (por ejemplo
                Negrita es <span className="font-mono">Ctrl+B</span> en inglés y{' '}
                <span className="font-mono">Ctrl+N</span> en español). Aquí siempre ves ambos.
              </div>
            </div>
          </aside>
        </div>
      ) : (
        /* Interactive Shortcuts Practice Gym */
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="text-xs text-slate-500">
                Reto <span className="font-mono tabular-nums font-bold text-slate-900">{gymIndex + 1}</span> de{' '}
                <span className="font-mono tabular-nums">{WORD_SHORTCUTS.length}</span> ·{' '}
                {currentGymShortcut.category}
              </div>
              <div className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
                <Award className="w-4 h-4" />
                <span className="font-mono tabular-nums">
                  {masteredShortcuts.length}/{WORD_SHORTCUTS.length}
                </span>{' '}
                dominados
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#185ABD]">
                ¿Qué comando rápido en Word en Español realiza esta acción?
              </div>
              <h2 className="text-2xl font-bold text-slate-900">{currentGymShortcut.action}</h2>
              <p className="text-sm text-slate-600">{currentGymShortcut.exampleBefore}</p>
            </div>

            {/* Selected Keys Display */}
            <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 flex-wrap">
                <Keyboard className="w-5 h-5 text-slate-400 mr-1" />
                {selectedVirtualKeys.length === 0 ? (
                  <span className="text-sm text-slate-500">
                    Presiona tu teclado o haz clic en las teclas de abajo para armar el comando...
                  </span>
                ) : (
                  selectedVirtualKeys.map((k, i) => (
                    <span key={k} className="inline-flex items-center gap-1.5">
                      <kbd className="font-mono text-sm font-bold px-3 py-1.5 bg-white border border-[#185ABD] text-[#185ABD] rounded-lg shadow-sm">
                        {k}
                      </kbd>
                      {i < selectedVirtualKeys.length - 1 && (
                        <span className="text-slate-400 font-bold">+</span>
                      )}
                    </span>
                  ))
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedVirtualKeys([]);
                    setGymFeedback('idle');
                  }}
                  className="p-2.5 text-slate-600 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                  title="Limpiar teclas"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={verifyVirtualCombo}
                  className="px-4 py-2.5 bg-[#185ABD] hover:bg-[#103F91] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Verificar comando
                </button>
              </div>
            </div>

            {/* Feedback Banner */}
            {gymFeedback === 'correct' && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <div className="font-bold text-emerald-900">
                      Correcto: {currentGymShortcut.keysEs.join(' + ')}
                    </div>
                    <div className="text-xs text-emerald-800 mt-0.5">
                      Resultado: {currentGymShortcut.exampleAfter}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={nextGymChallenge}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-lg cursor-pointer whitespace-nowrap shrink-0"
                >
                  Siguiente reto
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {gymFeedback === 'wrong' && (
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex flex-wrap items-center justify-between gap-3">
                <span>
                  Aún no coincide. Intenta de nuevo seleccionando la combinación correcta en Word en
                  Español.
                </span>
                <button
                  type="button"
                  onClick={() => setShowHint(true)}
                  className="font-semibold underline cursor-pointer"
                >
                  Ver respuesta
                </button>
              </div>
            )}

            {showHint && gymFeedback !== 'correct' && (
              <div className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3">
                Pista oficial: presiona{' '}
                <strong className="font-mono text-[#185ABD]">
                  {currentGymShortcut.keysEs.join(' + ')}
                </strong>
                .
              </div>
            )}

            {/* Safe Virtual Keyboard (Never triggers browser Ctrl+N or Ctrl+P popups) */}
            <div className="space-y-3 pt-2">
              <div className="text-xs font-medium text-slate-500">
                Teclado interactivo seguro (recomendado para atajos reservados por el navegador como
                Ctrl+N, Ctrl+T o Ctrl+P):
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap gap-2">
                  {VIRTUAL_KEYS_PRIMARY.map((key) => {
                    const active = selectedVirtualKeys.includes(key);
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleVirtualKey(key)}
                        className={`px-4 py-2.5 rounded-lg font-mono text-xs font-bold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#185ABD] text-white border-[#185ABD]'
                            : 'bg-slate-100 text-slate-800 border-slate-300 hover:bg-slate-200'
                        }`}
                      >
                        {key}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {VIRTUAL_KEYS_LETTERS.map((key) => {
                    const active = selectedVirtualKeys.includes(key);
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleVirtualKey(key)}
                        className={`w-10 h-10 rounded-lg font-mono text-xs font-bold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#185ABD] text-white border-[#185ABD]'
                            : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {key}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {VIRTUAL_KEYS_SPECIAL.map((key) => {
                    const active = selectedVirtualKeys.includes(key);
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleVirtualKey(key)}
                        className={`px-3 h-10 rounded-lg font-mono text-xs font-bold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#185ABD] text-white border-[#185ABD]'
                            : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {key}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => setShowHint((prev) => !prev)}
                className="text-slate-600 hover:text-slate-900 font-medium cursor-pointer"
              >
                {showHint ? 'Ocultar pista' : 'Necesito una pista'}
              </button>
              <button
                type="button"
                onClick={nextGymChallenge}
                className="text-[#185ABD] hover:text-[#103F91] font-semibold cursor-pointer"
              >
                Saltar al siguiente atajo →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
