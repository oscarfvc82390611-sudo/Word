import { useState, useEffect } from 'react';
import {
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Bold,
  Italic,
  Underline,
  CheckCircle2,
  Circle,
  RotateCcw,
  Columns2,
  Columns3,
  FileText,
  Image as ImageIcon,
  Table2,
  List,
  ListOrdered,
  Lightbulb,
  Award,
} from 'lucide-react';
import { PRACTICAL_EXERCISES } from '../data/exercisesData';
import { GENERATED_ASSETS } from '../data/assets';
import {
  BorderStyleType,
  ListStyleType,
  MarginPreset,
  PageNumberFormat,
  PageNumberPosition,
  PaperSize,
  TablePresetKind,
  TableVisualStyle,
  TextAlign,
  WatermarkType,
  WordSimState,
} from '../types';
import { SimulatedWordTable } from './SimulatedWordTable';

interface WordSimulatorLabProps {
  initialExerciseId?: string | null;
  customPreset?: { state: WordSimState; title: string } | null;
  completedExercises: string[];
  onCompleteExercise: (exerciseId: string) => void;
  onClearCustomPreset: () => void;
}

type SimRibbonTab = 'inicio' | 'insertar' | 'tablas' | 'diseno' | 'disposicion';

const PAPER_LABELS: Record<PaperSize, { name: string; dims: string }> = {
  carta: { name: 'Carta', dims: '21,59 × 27,94 cm' },
  oficio: { name: 'Oficio (Legal)', dims: '21,59 × 35,56 cm' },
  a4: { name: 'A4', dims: '21,0 × 29,7 cm' },
};

const MARGIN_PADDING: Record<MarginPreset, string> = {
  normal: 'p-8 sm:p-11',
  estrecho: 'p-4 sm:p-6',
  moderado: 'p-6 sm:p-8',
  apa: 'p-8 sm:p-10',
};

export function WordSimulatorLab({
  initialExerciseId,
  customPreset,
  completedExercises,
  onCompleteExercise,
  onClearCustomPreset,
}: WordSimulatorLabProps) {
  const [selectedExId, setSelectedExId] = useState<string>(
    initialExerciseId ?? PRACTICAL_EXERCISES[0].id
  );
  const [ribbonTab, setRibbonTab] = useState<SimRibbonTab>('inicio');
  const [isSandboxMode, setIsSandboxMode] = useState<boolean>(Boolean(customPreset));
  const [sandboxTitle, setSandboxTitle] = useState<string>(
    customPreset?.title ?? 'Documento Libre de Práctica'
  );
  const [showHintId, setShowHintId] = useState<string | null>(null);

  const activeExercise =
    PRACTICAL_EXERCISES.find((e) => e.id === selectedExId) ?? PRACTICAL_EXERCISES[0];

  const [doc, setDoc] = useState<WordSimState>(() =>
    customPreset ? { ...customPreset.state } : { ...activeExercise.initialState }
  );

  useEffect(() => {
    if (customPreset) {
      setIsSandboxMode(true);
      setSandboxTitle(customPreset.title);
      setDoc({ ...customPreset.state });
    }
  }, [customPreset]);

  useEffect(() => {
    if (initialExerciseId) {
      const found = PRACTICAL_EXERCISES.find((e) => e.id === initialExerciseId);
      if (found) {
        setIsSandboxMode(false);
        setSelectedExId(found.id);
        setDoc({ ...found.initialState });
        setShowHintId(null);
      }
    }
  }, [initialExerciseId]);

  const handleSelectExercise = (exId: string) => {
    const found = PRACTICAL_EXERCISES.find((e) => e.id === exId);
    if (!found) return;
    onClearCustomPreset();
    setIsSandboxMode(false);
    setSelectedExId(found.id);
    setDoc({ ...found.initialState });
    setShowHintId(null);
  };

  const criteriaResults = isSandboxMode
    ? []
    : activeExercise.criteria.map((c) => ({
        ...c,
        passed: c.check(doc),
      }));

  const passedCount = criteriaResults.filter((c) => c.passed).length;
  const allPassed = !isSandboxMode && criteriaResults.length > 0 && passedCount === criteriaResults.length;

  useEffect(() => {
    if (allPassed && !completedExercises.includes(activeExercise.id)) {
      onCompleteExercise(activeExercise.id);
    }
  }, [allPassed, activeExercise.id, completedExercises, onCompleteExercise]);

  const updateDoc = <K extends keyof WordSimState>(key: K, value: WordSimState[K]) => {
    setDoc((prev) => ({ ...prev, [key]: value }));
  };

  const formatPageNumber = (pageNum: 1 | 2, fmt: PageNumberFormat) => {
    if (fmt === 'roman') return pageNum === 1 ? 'i' : 'ii';
    return String(pageNum);
  };

  const showHeaderAndNumbersOnCurrentPage =
    !doc.differentFirstPage || doc.currentPagePreview === 2;

  const paperDimsClass =
    doc.orientation === 'horizontal'
      ? doc.paperSize === 'oficio'
        ? 'max-w-[760px] min-h-[430px]'
        : 'max-w-[700px] min-h-[430px]'
      : doc.paperSize === 'oficio'
      ? 'max-w-[560px] min-h-[720px]'
      : 'max-w-[560px] min-h-[590px]';

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 pb-16">
      {/* Top Bar of Lab */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-[#185ABD]">
            Simulador Interactivo de Microsoft Word · {PRACTICAL_EXERCISES.length} Misiones Prácticas Calificadas
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Taller Práctico: Aplica cada herramienta en tiempo real
          </h1>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start">
          <button
            type="button"
            onClick={() => {
              onClearCustomPreset();
              setIsSandboxMode(false);
              setDoc({ ...activeExercise.initialState });
            }}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              !isSandboxMode
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Ejercicios Guiados ({completedExercises.length}/{PRACTICAL_EXERCISES.length})
          </button>
          <button
            type="button"
            onClick={() => setIsSandboxMode(true)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isSandboxMode
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Modo Libre (Sandbox)
          </button>
        </div>
      </div>

      {/* Exercise Selector Strip */}
      {!isSandboxMode && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {PRACTICAL_EXERCISES.map((ex) => {
            const isCurrent = ex.id === activeExercise.id;
            const isDone = completedExercises.includes(ex.id);
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => handleSelectExercise(ex.id)}
                className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isCurrent
                    ? 'bg-[#185ABD] text-white border-[#185ABD]'
                    : ex.isCapstoneProject
                    ? 'bg-[#EFF6FF] text-[#103F91] border-[#185ABD]/50 hover:border-[#185ABD]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {isDone ? (
                  <CheckCircle2
                    className={`w-3.5 h-3.5 ${isCurrent ? 'text-white' : 'text-emerald-600'}`}
                  />
                ) : (
                  <span className="font-mono">{ex.number}</span>
                )}
                <span>{ex.title}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Two-Zone Educational Sandbox Layout: Left 8 cols Interactive Word Stage, Right 4 cols Mission Control */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT ZONE: Real Interactive Word Simulator */}
        <div className="xl:col-span-8 bg-white border border-slate-300 rounded-xl overflow-hidden shadow-sm">
          {/* Word Window Top Header */}
          <div className="bg-[#185ABD] text-white px-4 py-2 flex items-center justify-between text-xs">
            <span className="font-semibold flex items-center gap-2 truncate">
              <FileText className="w-4 h-4 shrink-0" />
              {isSandboxMode ? sandboxTitle : `Ejercicio ${activeExercise.number}: ${activeExercise.title}`}
            </span>
            <span className="font-mono text-[11px] text-blue-100 whitespace-nowrap shrink-0">
              {PAPER_LABELS[doc.paperSize].name} · {PAPER_LABELS[doc.paperSize].dims}
            </span>
          </div>

          {/* Functional Ribbon Tabs */}
          <div className="bg-slate-50 border-b border-slate-200 px-3 pt-1.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 overflow-x-auto">
              {(
                [
                  { id: 'inicio', label: 'Inicio' },
                  { id: 'insertar', label: 'Insertar' },
                  { id: 'tablas', label: 'Tablas' },
                  { id: 'diseno', label: 'Diseño' },
                  { id: 'disposicion', label: 'Disposición' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setRibbonTab(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-t-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    ribbonTab === tab.id
                      ? 'bg-white text-[#185ABD] border-t border-x border-slate-200 -mb-px'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                setDoc(
                  isSandboxMode && customPreset
                    ? { ...customPreset.state }
                    : { ...activeExercise.initialState }
                )
              }
              className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 hover:text-slate-900 px-2 py-1 rounded hover:bg-slate-200/70 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reiniciar hoja
            </button>
          </div>

          {/* Functional Ribbon Toolbar Controls */}
          <div className="bg-white border-b border-slate-200 px-4 py-3 min-h-[82px] flex flex-wrap items-center gap-4 text-xs">
            {ribbonTab === 'inicio' && (
              <>
                {/* Font group */}
                <div className="flex flex-wrap items-center gap-2 pr-4 border-r border-slate-200">
                  <select
                    aria-label="Tipo de fuente"
                    value={doc.fontFamily}
                    onChange={(e) =>
                      updateDoc('fontFamily', e.target.value as WordSimState['fontFamily'])
                    }
                    className="px-2 py-1.5 border border-slate-300 rounded-md bg-white text-xs font-medium text-slate-800"
                  >
                    <option value="Calibri">Calibri</option>
                    <option value="Arial">Arial</option>
                    <option value="Times New Roman">Times New Roman</option>
                    <option value="Georgia">Georgia</option>
                  </select>

                  <select
                    aria-label="Tamaño de fuente"
                    value={doc.fontSize}
                    onChange={(e) => updateDoc('fontSize', Number(e.target.value))}
                    className="px-2 py-1.5 border border-slate-300 rounded-md bg-white text-xs font-mono text-slate-800"
                  >
                    {[10, 11, 12, 13, 14].map((sz) => (
                      <option key={sz} value={sz}>
                        {sz} pt
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => updateDoc('boldTitle', !doc.boldTitle)}
                    title="Negrita en Título (Ctrl+N)"
                    className={`px-2 py-1.5 rounded border font-bold inline-flex items-center gap-1 cursor-pointer ${
                      doc.boldTitle
                        ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Bold className="w-3.5 h-3.5" />
                    Título
                  </button>

                  <button
                    type="button"
                    onClick={() => updateDoc('italicSubtitle', !doc.italicSubtitle)}
                    title="Cursiva en Subtítulo (Ctrl+K)"
                    className={`px-2 py-1.5 rounded border cursor-pointer ${
                      doc.italicSubtitle
                        ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Italic className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => updateDoc('underlineTitle', !doc.underlineTitle)}
                    title="Subrayado en Título (Ctrl+S)"
                    className={`px-2 py-1.5 rounded border cursor-pointer ${
                      doc.underlineTitle
                        ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Underline className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Title Alignment */}
                <div className="flex items-center gap-1 pr-4 border-r border-slate-200">
                  <span className="text-[11px] text-slate-500 mr-1">Título:</span>
                  {(
                    [
                      { id: 'left', icon: AlignLeft, label: 'Izquierda' },
                      { id: 'center', icon: AlignCenter, label: 'Centrar' },
                      { id: 'right', icon: AlignRight, label: 'Derecha' },
                    ] as const
                  ).map((al) => {
                    const Icon = al.icon;
                    return (
                      <button
                        key={al.id}
                        type="button"
                        onClick={() => updateDoc('titleAlign', al.id)}
                        title={`Título: ${al.label}`}
                        className={`p-1.5 rounded border cursor-pointer ${
                          doc.titleAlign === al.id
                            ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </button>
                    );
                  })}
                </div>

                {/* Body Alignment & Line Spacing */}
                <div className="flex flex-wrap items-center gap-1 pr-4 border-r border-slate-200">
                  <span className="text-[11px] text-slate-500 mr-1">Cuerpo:</span>
                  {(
                    [
                      { id: 'left', icon: AlignLeft, label: 'Izquierda (Ctrl+Q)' },
                      { id: 'center', icon: AlignCenter, label: 'Centrar (Ctrl+T)' },
                      { id: 'right', icon: AlignRight, label: 'Derecha (Ctrl+D)' },
                      { id: 'justify', icon: AlignJustify, label: 'Justificar (Ctrl+J)' },
                    ] as { id: TextAlign; icon: typeof AlignLeft; label: string }[]
                  ).map((al) => {
                    const Icon = al.icon;
                    return (
                      <button
                        key={al.id}
                        type="button"
                        onClick={() => updateDoc('textAlign', al.id)}
                        title={al.label}
                        className={`p-1.5 rounded border cursor-pointer ${
                          doc.textAlign === al.id
                            ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </button>
                    );
                  })}

                  <select
                    aria-label="Interlineado"
                    value={doc.lineSpacing}
                    onChange={(e) =>
                      updateDoc('lineSpacing', Number(e.target.value) as WordSimState['lineSpacing'])
                    }
                    className="ml-1 px-2 py-1.5 border border-slate-300 rounded-md bg-white text-xs font-mono text-slate-800"
                  >
                    <option value={1}>Interl. 1,0</option>
                    <option value={1.15}>Interl. 1,15</option>
                    <option value={1.5}>Interl. 1,5</option>
                    <option value={2}>Interl. 2,0</option>
                  </select>
                </div>

                {/* Bullets & Numbering */}
                <div className="flex flex-wrap items-center gap-1">
                  <span className="text-[11px] text-slate-500 mr-1">Lista:</span>
                  {(
                    [
                      { id: 'none', label: 'Sin' },
                      { id: 'disc', label: '• Viñeta' },
                      { id: 'check', label: '✓ Check' },
                      { id: 'decimal', label: '1.2.3' },
                      { id: 'multilevel', label: '1.1 Multinivel' },
                    ] as { id: ListStyleType; label: string }[]
                  ).map((ls) => (
                    <button
                      key={ls.id}
                      type="button"
                      onClick={() => updateDoc('listStyle', ls.id)}
                      className={`px-2 py-1.5 rounded border text-[11px] font-semibold cursor-pointer whitespace-nowrap ${
                        doc.listStyle === ls.id
                          ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {ls.label}
                    </button>
                  ))}
                </div>
              </>
            )}

            {ribbonTab === 'insertar' && (
              <>
                <div className="flex flex-wrap items-center gap-2 pr-4 border-r border-slate-200">
                  <button
                    type="button"
                    onClick={() => updateDoc('headerEnabled', !doc.headerEnabled)}
                    className={`px-3 py-1.5 rounded-md border font-semibold cursor-pointer ${
                      doc.headerEnabled
                        ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                        : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Encabezado {doc.headerEnabled ? '✓' : ''}
                  </button>
                  <button
                    type="button"
                    onClick={() => updateDoc('footerEnabled', !doc.footerEnabled)}
                    className={`px-3 py-1.5 rounded-md border font-semibold cursor-pointer ${
                      doc.footerEnabled
                        ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                        : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Pie de página {doc.footerEnabled ? '✓' : ''}
                  </button>
                  <button
                    type="button"
                    onClick={() => updateDoc('differentFirstPage', !doc.differentFirstPage)}
                    className={`px-3 py-1.5 rounded-md border font-semibold cursor-pointer ${
                      doc.differentFirstPage
                        ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                        : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Primera página diferente {doc.differentFirstPage ? '✓' : ''}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2 pr-4 border-r border-slate-200">
                  <span className="text-[11px] text-slate-500">N.º Página:</span>
                  <select
                    aria-label="Posición de número de página"
                    value={doc.pageNumberPos}
                    onChange={(e) =>
                      updateDoc('pageNumberPos', e.target.value as PageNumberPosition)
                    }
                    className="px-2 py-1.5 border border-slate-300 rounded-md bg-white text-xs text-slate-800"
                  >
                    <option value="none">Sin numeración</option>
                    <option value="top-right">Principio · Derecha (APA)</option>
                    <option value="bottom-center">Final · Centro</option>
                    <option value="bottom-right">Final · Derecha</option>
                  </select>

                  <select
                    aria-label="Formato de numeración"
                    value={doc.pageNumberFormat}
                    onChange={(e) =>
                      updateDoc('pageNumberFormat', e.target.value as PageNumberFormat)
                    }
                    className="px-2 py-1.5 border border-slate-300 rounded-md bg-white text-xs font-mono text-slate-800"
                  >
                    <option value="arabic">1, 2, 3</option>
                    <option value="roman">i, ii, iii</option>
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateDoc('dropCap', !doc.dropCap)}
                    className={`px-3 py-1.5 rounded-md border font-semibold cursor-pointer ${
                      doc.dropCap
                        ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                        : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Letra capital
                  </button>
                  <button
                    type="button"
                    onClick={() => updateDoc('showSamplePhoto', !doc.showSamplePhoto)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border font-semibold cursor-pointer ${
                      doc.showSamplePhoto
                        ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                        : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    Fotografía
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!doc.showSamplePhoto) updateDoc('showSamplePhoto', true);
                      updateDoc('photoTextOverlay', !(doc.photoTextOverlay ?? false));
                    }}
                    className={`px-3 py-1.5 rounded-md border font-semibold cursor-pointer ${
                      doc.photoTextOverlay
                        ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                        : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Texto encima de imagen {doc.photoTextOverlay ? '✓' : ''}
                  </button>
                  <button
                    type="button"
                    onClick={() => updateDoc('showSampleTable', !doc.showSampleTable)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border font-semibold cursor-pointer ${
                      doc.showSampleTable
                        ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                        : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Table2 className="w-3.5 h-3.5" />
                    Tabla de datos
                  </button>
                </div>
              </>
            )}

            {ribbonTab === 'tablas' && (
              <>
                <div className="flex flex-wrap items-center gap-2 pr-4 border-r border-slate-200">
                  <button
                    type="button"
                    onClick={() => updateDoc('showSampleTable', !doc.showSampleTable)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border font-semibold cursor-pointer ${
                      doc.showSampleTable
                        ? 'bg-[#185ABD] border-[#185ABD] text-white'
                        : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Table2 className="w-3.5 h-3.5" />
                    {doc.showSampleTable ? 'Tabla activa ✓' : 'Mostrar tabla'}
                  </button>

                  <select
                    aria-label="Modelo de tabla"
                    value={doc.tableKind ?? 'cronograma'}
                    onChange={(e) => {
                      updateDoc('showSampleTable', true);
                      updateDoc('tableKind', e.target.value as TablePresetKind);
                    }}
                    className="px-2 py-1.5 border border-slate-300 rounded-md bg-white text-xs font-semibold text-slate-800"
                  >
                    <option value="cronograma">Cronograma (3 cols)</option>
                    <option value="cotizacion">Cotización (5 cols)</option>
                    <option value="inventario">Inventario (6 cols)</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => {
                      updateDoc('showSampleTable', true);
                      updateDoc('tableExtraRows', Math.min(2, (doc.tableExtraRows ?? 0) + 1));
                    }}
                    className="px-2.5 py-1.5 rounded-md border border-slate-300 text-slate-800 font-semibold hover:bg-slate-50 cursor-pointer"
                  >
                    + Fila (Tab)
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateDoc('tableExtraRows', Math.max(0, (doc.tableExtraRows ?? 0) - 1))
                    }
                    className="px-2.5 py-1.5 rounded-md border border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    − Fila
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 pr-4 border-r border-slate-200">
                  <span className="text-[11px] text-slate-500">Estilo:</span>
                  {(
                    [
                      { id: 'simple', label: 'Simple' },
                      { id: 'corporativo', label: 'Corporativo' },
                      { id: 'elegante', label: 'Elegante' },
                    ] as { id: TableVisualStyle; label: string }[]
                  ).map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => updateDoc('tableStyle', st.id)}
                      className={`px-2.5 py-1.5 rounded-md border font-semibold cursor-pointer ${
                        (doc.tableStyle ?? 'corporativo') === st.id
                          ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                          : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => updateDoc('tableBandedRows', !(doc.tableBandedRows ?? false))}
                    className={`px-2.5 py-1.5 rounded-md border font-semibold cursor-pointer ${
                      doc.tableBandedRows
                        ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                        : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Filas con bandas {doc.tableBandedRows ? '✓' : ''}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => updateDoc('tableMergedHeader', !(doc.tableMergedHeader ?? false))}
                    className={`px-2.5 py-1.5 rounded-md border font-semibold cursor-pointer ${
                      doc.tableMergedHeader
                        ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                        : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Combinar título superior {doc.tableMergedHeader ? '✓' : ''}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      updateDoc('tableRightAlignNumbers', !(doc.tableRightAlignNumbers ?? false))
                    }
                    className={`px-2.5 py-1.5 rounded-md border font-semibold cursor-pointer ${
                      doc.tableRightAlignNumbers
                        ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                        : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Cifras a la derecha {doc.tableRightAlignNumbers ? '✓' : ''}
                  </button>

                  <button
                    type="button"
                    onClick={() => updateDoc('tableShowTotals', !(doc.tableShowTotals ?? false))}
                    className={`px-2.5 py-1.5 rounded-md border font-semibold cursor-pointer ${
                      doc.tableShowTotals
                        ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                        : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Totales =SUM(ABOVE) {doc.tableShowTotals ? '✓' : ''}
                  </button>

                  <button
                    type="button"
                    onClick={() => updateDoc('tableRepeatHeader', !(doc.tableRepeatHeader ?? false))}
                    className={`px-2.5 py-1.5 rounded-md border font-semibold cursor-pointer ${
                      doc.tableRepeatHeader
                        ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                        : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Repetir títulos {doc.tableRepeatHeader ? '✓' : ''}
                  </button>

                  <select
                    aria-label="Ordenar tabla"
                    value={doc.tableSorted ?? 'none'}
                    onChange={(e) =>
                      updateDoc('tableSorted', e.target.value as 'none' | 'alpha' | 'value')
                    }
                    className="px-2 py-1.5 border border-slate-300 rounded-md bg-white text-xs text-slate-800"
                  >
                    <option value="none">Sin ordenar</option>
                    <option value="alpha">Ordenar A–Z</option>
                    <option value="value">Ordenar por Valor</option>
                  </select>
                </div>
              </>
            )}

            {ribbonTab === 'diseno' && (
              <>
                <div className="flex flex-wrap items-center gap-2 pr-4 border-r border-slate-200">
                  <span className="text-[11px] text-slate-500">Marca de agua / Fondo:</span>
                  {(
                    [
                      { id: 'none', label: 'Ninguna' },
                      { id: 'text', label: 'Texto diagonal' },
                      { id: 'image', label: 'Escudo de fondo' },
                    ] as { id: WatermarkType; label: string }[]
                  ).map((wm) => (
                    <button
                      key={wm.id}
                      type="button"
                      onClick={() => updateDoc('watermarkType', wm.id)}
                      className={`px-2.5 py-1.5 rounded-md border font-semibold cursor-pointer ${
                        doc.watermarkType === wm.id
                          ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                          : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {wm.label}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => updateDoc('bgPhotoEnabled', !(doc.bgPhotoEnabled ?? false))}
                    className={`px-2.5 py-1.5 rounded-md border font-semibold cursor-pointer ${
                      doc.bgPhotoEnabled
                        ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                        : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Foto detrás del texto {doc.bgPhotoEnabled ? '✓' : ''}
                  </button>

                  {doc.bgPhotoEnabled && (
                    <select
                      aria-label="Opacidad de foto de fondo"
                      value={doc.bgPhotoOpacity ?? 25}
                      onChange={(e) => updateDoc('bgPhotoOpacity', Number(e.target.value))}
                      className="px-2 py-1.5 border border-slate-300 rounded-md bg-white text-xs font-mono text-slate-800"
                    >
                      <option value={15}>Opac. 15% (Suave)</option>
                      <option value={25}>Opac. 25% (Media)</option>
                      <option value={45}>Opac. 45%</option>
                      <option value={85}>Opac. 85% (Intensa)</option>
                    </select>
                  )}
                </div>

                <div className="flex items-center gap-2 pr-4 border-r border-slate-200">
                  <span className="text-[11px] text-slate-500">Color de hoja:</span>
                  {[
                    { hex: '#FFFFFF', label: 'Blanco' },
                    { hex: '#FDFCF7', label: 'Marfil' },
                    { hex: '#F0F7FF', label: 'Azul suave' },
                  ].map((col) => (
                    <button
                      key={col.hex}
                      type="button"
                      onClick={() => updateDoc('pageColor', col.hex)}
                      title={col.label}
                      className={`w-6 h-6 rounded border cursor-pointer ${
                        doc.pageColor === col.hex
                          ? 'ring-2 ring-[#185ABD] border-[#185ABD]'
                          : 'border-slate-300'
                      }`}
                      style={{ backgroundColor: col.hex }}
                    />
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-slate-500">Bordes de página:</span>
                  {(
                    [
                      { id: 'none', label: 'Sin borde' },
                      { id: 'simple', label: 'Simple' },
                      { id: 'double', label: 'Doble' },
                      { id: 'institutional', label: 'Institucional' },
                    ] as { id: BorderStyleType; label: string }[]
                  ).map((bd) => (
                    <button
                      key={bd.id}
                      type="button"
                      onClick={() => updateDoc('pageBorder', bd.id)}
                      className={`px-2.5 py-1.5 rounded-md border font-semibold cursor-pointer ${
                        doc.pageBorder === bd.id
                          ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                          : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {bd.label}
                    </button>
                  ))}
                </div>
              </>
            )}

            {ribbonTab === 'disposicion' && (
              <>
                <div className="flex items-center gap-1.5 pr-4 border-r border-slate-200">
                  <span className="text-[11px] text-slate-500">Tamaño:</span>
                  {(['carta', 'oficio', 'a4'] as PaperSize[]).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => updateDoc('paperSize', sz)}
                      className={`px-2.5 py-1.5 rounded-md border font-semibold cursor-pointer ${
                        doc.paperSize === sz
                          ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                          : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {PAPER_LABELS[sz].name}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 pr-4 border-r border-slate-200">
                  <span className="text-[11px] text-slate-500">Orientación:</span>
                  {(['vertical', 'horizontal'] as const).map((ori) => (
                    <button
                      key={ori}
                      type="button"
                      onClick={() => updateDoc('orientation', ori)}
                      className={`px-2.5 py-1.5 rounded-md border font-semibold capitalize cursor-pointer ${
                        doc.orientation === ori
                          ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                          : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {ori}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 pr-4 border-r border-slate-200">
                  <span className="text-[11px] text-slate-500">Márgenes:</span>
                  <select
                    aria-label="Márgenes de página"
                    value={doc.margins}
                    onChange={(e) => updateDoc('margins', e.target.value as MarginPreset)}
                    className="px-2 py-1.5 border border-slate-300 rounded-md bg-white text-xs text-slate-800"
                  >
                    <option value="normal">Normal (2,5 / 3 cm)</option>
                    <option value="estrecho">Estrecho (1,27 cm)</option>
                    <option value="moderado">Moderado (2,5 / 1,9 cm)</option>
                    <option value="apa">Normas APA (2,54 cm)</option>
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-slate-500">Columnas:</span>
                  {([1, 2, 3] as const).map((col) => (
                    <button
                      key={col}
                      type="button"
                      onClick={() => updateDoc('columns', col)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border font-semibold cursor-pointer ${
                        doc.columns === col
                          ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                          : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {col === 2 && <Columns2 className="w-3.5 h-3.5" />}
                      {col === 3 && <Columns3 className="w-3.5 h-3.5" />}
                      {col}
                    </button>
                  ))}

                  {doc.columns > 1 && (
                    <button
                      type="button"
                      onClick={() => updateDoc('columnDivider', !doc.columnDivider)}
                      className={`px-2.5 py-1.5 rounded-md border font-semibold cursor-pointer ${
                        doc.columnDivider
                          ? 'bg-[#EFF6FF] border-[#185ABD] text-[#185ABD]'
                          : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      Línea entre columnas {doc.columnDivider ? '✓' : ''}
                    </button>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Horizontal Ruler */}
          <div className="bg-slate-100 border-b border-slate-200 px-6 py-1 flex items-center justify-center">
            <div className="w-full max-w-[560px] flex justify-between text-[10px] font-mono text-slate-400 bg-white border border-slate-200 px-4 py-0.5">
              <span>0</span>
              <span>3</span>
              <span>6</span>
              <span>9</span>
              <span>12</span>
              <span>15</span>
              <span>{doc.orientation === 'horizontal' ? '27 cm' : '21 cm'}</span>
            </div>
          </div>

          {/* Simulated Paper Canvas */}
          <div className="bg-slate-200/75 p-5 sm:p-8 flex justify-center overflow-x-auto">
            <div
              className={`relative bg-white shadow-md border border-slate-300 w-full transition-all duration-200 flex flex-col justify-between ${paperDimsClass}`}
              style={{
                backgroundColor: doc.pageColor,
                fontFamily: doc.fontFamily,
              }}
            >
              {/* Full-page Photo Behind Text Layer ("Ajustar texto → Detrás del texto") */}
              {doc.bgPhotoEnabled && (
                <div
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                  style={{ opacity: (doc.bgPhotoOpacity ?? 25) / 100 }}
                >
                  <img
                    src={GENERATED_ASSETS.heroWorkspace}
                    alt="Imagen de fondo colocada detrás del texto en Word"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Simulated Watermark Layer */}
              {doc.watermarkType === 'image' && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-18">
                  <img
                    src={GENERATED_ASSETS.watermarkEmblem}
                    alt="Imagen de fondo decolorada en Word"
                    referrerPolicy="no-referrer"
                    className="w-64 h-64 object-contain"
                  />
                </div>
              )}

              {doc.watermarkType === 'text' && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
                  <span className="text-5xl font-bold tracking-[0.25em] text-slate-400/25 -rotate-35 select-none">
                    {doc.watermarkText || 'CONFIDENCIAL'}
                  </span>
                </div>
              )}

              {/* Page Margins & Optional Page Border */}
              <div
                className={`relative z-10 flex-1 flex flex-col justify-between ${MARGIN_PADDING[doc.margins]} ${
                  doc.pageBorder === 'institutional'
                    ? 'm-3 border-4 border-double border-[#185ABD]'
                    : doc.pageBorder === 'double'
                    ? 'm-3 border-4 border-double border-slate-800'
                    : doc.pageBorder === 'simple'
                    ? 'm-3 border border-slate-800'
                    : ''
                }`}
              >
                {/* Header Zone */}
                <div className="min-h-[24px] mb-4">
                  {showHeaderAndNumbersOnCurrentPage &&
                    (doc.headerEnabled || doc.pageNumberPos === 'top-right') && (
                      <div className="pb-2 border-b border-slate-200 flex items-center justify-between gap-2 text-[11px] text-slate-500">
                        <span className="truncate">
                          {doc.headerEnabled
                            ? doc.headerText || 'ENCABEZADO DEL DOCUMENTO'
                            : ''}
                        </span>
                        {doc.pageNumberPos === 'top-right' && (
                          <span className="font-mono font-semibold text-slate-700 shrink-0">
                            {formatPageNumber(doc.currentPagePreview, doc.pageNumberFormat)}
                          </span>
                        )}
                      </div>
                    )}
                  {!showHeaderAndNumbersOnCurrentPage &&
                    (doc.headerEnabled || doc.pageNumberPos !== 'none') && (
                      <div className="text-[10px] font-mono text-slate-400 text-center py-0.5 bg-slate-50 border border-dashed border-slate-200 rounded">
                        Portada (Página 1): Encabezado y número ocultos por "Primera página diferente"
                      </div>
                    )}
                </div>

                {/* Editable Document Body */}
                <div className="flex-1 space-y-3.5">
                  <input
                    type="text"
                    aria-label="Título del documento"
                    value={doc.title}
                    onChange={(e) => updateDoc('title', e.target.value)}
                    className={`w-full bg-transparent focus:outline-none focus:bg-blue-50/40 rounded px-1 text-slate-900 ${
                      doc.boldTitle ? 'font-bold' : 'font-normal'
                    } ${doc.underlineTitle ? 'underline' : ''}`}
                    style={{
                      textAlign: doc.titleAlign,
                      fontSize: `${doc.fontSize + 4}px`,
                    }}
                  />

                  {doc.subtitle && (
                    <div
                      className={`text-xs text-slate-600 px-1 ${
                        doc.italicSubtitle ? 'italic' : ''
                      }`}
                      style={{ textAlign: doc.titleAlign }}
                    >
                      {doc.subtitle}
                    </div>
                  )}

                  {doc.showSamplePhoto && (
                    <div className="my-2 rounded overflow-hidden border border-slate-200 relative">
                      <img
                        src={GENERATED_ASSETS.newsletterPhoto}
                        alt="Fotografía insertada en el documento de Word"
                        referrerPolicy="no-referrer"
                        className="w-full h-40 object-cover"
                      />
                      {doc.photoTextOverlay ? (
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/45 to-slate-900/20 flex flex-col justify-end p-4 text-white">
                          <input
                            type="text"
                            aria-label="Título encima de la imagen"
                            value={doc.photoTextOverlayTitle ?? 'TEXTO ENCIMA DE LA IMAGEN'}
                            onChange={(e) => updateDoc('photoTextOverlayTitle', e.target.value)}
                            className="bg-transparent font-bold text-sm tracking-wide text-white focus:outline-none focus:bg-white/15 rounded px-1"
                          />
                          <p className="text-[11px] text-slate-200 px-1 mt-0.5 leading-snug">
                            {doc.photoTextOverlayBody ??
                              'Cuadro de texto sin contorno ubicado directamente sobre la fotografía con contraste legible.'}
                          </p>
                        </div>
                      ) : (
                        <div className="bg-slate-50 px-2.5 py-1 text-[10px] text-slate-500 italic">
                          Fotografía insertada con ajuste de texto editorial.
                        </div>
                      )}
                    </div>
                  )}

                  <div
                    className={`space-y-3 text-slate-800 px-1 ${
                      doc.columns === 2
                        ? 'word-columns-2'
                        : doc.columns === 3
                        ? 'word-columns-3'
                        : ''
                    } ${doc.columnDivider && doc.columns > 1 ? 'word-columns-divider' : ''}`}
                    style={{
                      textAlign: doc.textAlign,
                      lineHeight: doc.lineSpacing,
                      fontSize: `${doc.fontSize}px`,
                    }}
                  >
                    {doc.bodyParagraphs.map((para, idx) => (
                      <p key={idx} className={doc.dropCap && idx === 0 ? 'word-drop-cap' : ''}>
                        {para}
                      </p>
                    ))}
                  </div>

                  {doc.showSampleTable && <SimulatedWordTable doc={doc} />}

                  {doc.listItems.length > 0 && (
                    <div
                      className="pt-1 space-y-1.5 px-1 text-slate-800"
                      style={{
                        lineHeight: doc.lineSpacing,
                        fontSize: `${doc.fontSize}px`,
                      }}
                    >
                      {doc.listItems.map((item, idx) => {
                        const multilevelLabels = ['1.', '1.1', '1.2', '2.', '2.1', '2.2'];
                        const isSubItem =
                          doc.listStyle === 'multilevel' && (idx === 1 || idx === 2 || idx === 4 || idx === 5);

                        return (
                          <div
                            key={idx}
                            className={`flex items-start gap-2.5 ${isSubItem ? 'pl-6' : ''}`}
                          >
                            {doc.listStyle !== 'none' && (
                              <span className="font-mono font-bold text-[#185ABD] shrink-0">
                                {doc.listStyle === 'multilevel'
                                  ? multilevelLabels[idx] ?? `${idx + 1}.`
                                  : doc.listStyle === 'decimal'
                                  ? `${idx + 1}.`
                                  : doc.listStyle === 'check'
                                  ? '✓'
                                  : doc.listStyle === 'square'
                                  ? '■'
                                  : '•'}
                              </span>
                            )}
                            <span className={doc.listStyle === 'multilevel' && !isSubItem ? 'font-semibold text-slate-900' : ''}>
                              {item}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Footer Zone */}
                <div className="min-h-[24px] mt-6">
                  {showHeaderAndNumbersOnCurrentPage &&
                    (doc.footerEnabled ||
                      doc.pageNumberPos === 'bottom-center' ||
                      doc.pageNumberPos === 'bottom-right') && (
                      <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-2 text-[11px] text-slate-500">
                        <span className="truncate">
                          {doc.footerEnabled ? doc.footerText || 'Pie de página institucional' : ''}
                        </span>
                        {doc.pageNumberPos === 'bottom-center' && (
                          <span className="font-mono font-semibold text-slate-700 mx-auto">
                            — {formatPageNumber(doc.currentPagePreview, doc.pageNumberFormat)} —
                          </span>
                        )}
                        {doc.pageNumberPos === 'bottom-right' && (
                          <span className="font-mono font-semibold text-slate-700 shrink-0">
                            Página {formatPageNumber(doc.currentPagePreview, doc.pageNumberFormat)}
                          </span>
                        )}
                      </div>
                    )}
                </div>
              </div>
            </div>
          </div>

          {/* Word Status Bar with Page 1 / Page 2 Preview Switcher */}
          <div className="bg-slate-100 border-t border-slate-200 px-4 py-2 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-700">
            <div className="flex items-center gap-3">
              <span className="font-mono tabular-nums font-semibold">
                Página {doc.currentPagePreview} de 2
              </span>
              <span className="text-slate-400">·</span>
              <span>
                {doc.orientation === 'horizontal' ? 'Horizontal' : 'Vertical'} · {doc.columns}{' '}
                {doc.columns === 1 ? 'columna' : 'columnas'}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => updateDoc('currentPagePreview', 1)}
                className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                  doc.currentPagePreview === 1
                    ? 'bg-[#185ABD] text-white'
                    : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
                }`}
              >
                Ver Página 1
              </button>
              <button
                type="button"
                onClick={() => updateDoc('currentPagePreview', 2)}
                className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                  doc.currentPagePreview === 2
                    ? 'bg-[#185ABD] text-white'
                    : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
                }`}
              >
                Ver Página 2
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT ZONE: Guided Exercise Checklist OR Sandbox Guide */}
        <aside className="xl:col-span-4 space-y-4">
          {!isSandboxMode ? (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>
                    Ejercicio {activeExercise.number} · {activeExercise.difficulty}
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-[#185ABD]">
                    {passedCount}/{criteriaResults.length} metas
                  </span>
                </div>
                <h2 className="mt-1.5 text-lg font-bold text-slate-900">
                  {activeExercise.title}
                </h2>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  {activeExercise.scenario}
                </p>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    allPassed ? 'bg-emerald-600' : 'bg-[#185ABD]'
                  }`}
                  style={{
                    width: `${
                      criteriaResults.length > 0
                        ? Math.round((passedCount / criteriaResults.length) * 100)
                        : 0
                    }%`,
                  }}
                />
              </div>

              {/* Live Auto-Graded Criteria Checklist */}
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-slate-900">
                  Requisitos evaluados automáticamente:
                </div>

                {criteriaResults.map((crit) => (
                  <div
                    key={crit.id}
                    className={`p-3.5 rounded-lg border transition-colors ${
                      crit.passed
                        ? 'bg-emerald-50/70 border-emerald-200'
                        : 'bg-[#F8FAFC] border-slate-200'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {crit.passed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1 min-w-0">
                        <div
                          className={`text-xs font-semibold leading-snug ${
                            crit.passed ? 'text-emerald-900' : 'text-slate-800'
                          }`}
                        >
                          {crit.label}
                        </div>

                        {!crit.passed && (
                          <button
                            type="button"
                            onClick={() =>
                              setShowHintId((prev) => (prev === crit.id ? null : crit.id))
                            }
                            className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#185ABD] hover:underline cursor-pointer"
                          >
                            <Lightbulb className="w-3 h-3" />
                            {showHintId === crit.id ? 'Ocultar pista' : 'Ver cómo hacerlo'}
                          </button>
                        )}

                        {showHintId === crit.id && !crit.passed && (
                          <p className="mt-1.5 text-[11px] text-slate-600 bg-white border border-slate-200 rounded p-2">
                            {crit.hint}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {allPassed && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-emerald-900">
                    <Award className="w-5 h-5 text-emerald-600" />
                    Ejercicio práctico aprobado
                  </div>
                  <p className="text-xs text-emerald-800 leading-relaxed">
                    Excelente trabajo. Cumpliste todos los criterios técnicos y tu avance ya quedó
                    registrado en tu boletín.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      const idx = PRACTICAL_EXERCISES.findIndex((e) => e.id === activeExercise.id);
                      const next = PRACTICAL_EXERCISES[(idx + 1) % PRACTICAL_EXERCISES.length];
                      handleSelectExercise(next.id);
                    }}
                    className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                  >
                    Continuar al siguiente ejercicio →
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="text-xs font-semibold text-[#185ABD]">Modo Libre (Sandbox)</div>
              <h2 className="text-lg font-bold text-slate-900">{sandboxTitle}</h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                Experimenta libremente combinando las 4 pestañas de la cinta superior: cambia entre
                papel Carta y Oficio, prueba columnas periodísticas con línea divisoria, activa
                marca de agua de imagen o texto, encabezados, numeración romana o arábiga y edita el
                título directamente en la hoja.
              </p>

              <div className="pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-700">
                <div className="font-semibold text-slate-900">Ideas rápidas para probar:</div>
                <ul className="space-y-1.5">
                  <li className="flex items-center gap-2">
                    <List className="w-3.5 h-3.5 text-[#185ABD]" />
                    Alterna viñetas y numeración en la pestaña Inicio.
                  </li>
                  <li className="flex items-center gap-2">
                    <Columns2 className="w-3.5 h-3.5 text-[#185ABD]" />
                    Activa 2 o 3 columnas en Disposición + Letra capital en Insertar.
                  </li>
                  <li className="flex items-center gap-2">
                    <ListOrdered className="w-3.5 h-3.5 text-[#185ABD]" />
                    Prueba "Primera página diferente" y cambia entre Página 1 y Página 2.
                  </li>
                </ul>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
