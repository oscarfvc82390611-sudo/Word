import { useState } from 'react';
import {
  FileText,
  Save,
  Undo2,
  Redo2,
  Search,
  Minus,
  Square,
  X,
  ZoomIn,
  BookOpen,
  Printer,
  Globe,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { ENTRY_STEPS, WINDOW_HOTSPOTS, RIBBON_TABS } from '../data/interfaceData';
import { MainSection } from '../types';

interface WordInterfaceExplorerProps {
  onNavigate: (section: MainSection) => void;
}

export function WordInterfaceExplorer({ onNavigate }: WordInterfaceExplorerProps) {
  const [subMode, setSubMode] = useState<'anatomia' | 'menus'>('anatomia');
  const [activeHotspotId, setActiveHotspotId] = useState<string>(WINDOW_HOTSPOTS[0].id);
  const [activeRibbonId, setActiveRibbonId] = useState<string>(RIBBON_TABS[1].id); // Inicio default
  const [activeToolId, setActiveToolId] = useState<string>(RIBBON_TABS[1].tools[0].id);

  const activeHotspot =
    WINDOW_HOTSPOTS.find((h) => h.id === activeHotspotId) ?? WINDOW_HOTSPOTS[0];
  const activeRibbonTab =
    RIBBON_TABS.find((t) => t.id === activeRibbonId) ?? RIBBON_TABS[0];
  const activeTool =
    activeRibbonTab.tools.find((t) => t.id === activeToolId) ?? activeRibbonTab.tools[0];

  const handleSelectTab = (tabId: string) => {
    setActiveRibbonId(tabId);
    const found = RIBBON_TABS.find((t) => t.id === tabId);
    if (found && found.tools.length > 0) {
      setActiveToolId(found.tools[0].id);
    }
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 pb-16">
      {/* Header & Mode Switch */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-semibold text-[#185ABD]">
            Entorno Oficial de Microsoft Word · Exploración Interactiva
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Cómo entrar, partes de la ventana y cada menú de Word
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Haz clic en cualquier zona numerada de la ventana simulada para descubrir su nombre y
            función, o cambia al Explorador de Menús para revisar todas las pestañas de la Cinta de
            Opciones paso a paso.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start">
          <button
            type="button"
            onClick={() => setSubMode('anatomia')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subMode === 'anatomia'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Ingreso y Partes de Word
          </button>
          <button
            type="button"
            onClick={() => setSubMode('menus')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subMode === 'menus'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Explorador de los 9 Menús
          </button>
        </div>
      </div>

      {subMode === 'anatomia' ? (
        <div className="space-y-10">
          {/* Step 1: How to enter Word */}
          <section className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900">
              1. Cómo entrar a Microsoft Word y ver su pantalla de presentación
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ENTRY_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5"
                >
                  <div className="text-xs font-mono tabular-nums font-semibold text-[#185ABD]">
                    Paso {item.step}
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                  <div className="text-xs font-mono bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1.5 text-slate-800">
                    {item.command}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Step 2: Interactive Clickable Word Window Anatomy */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900">
                2. Anatomía Interactiva de la Ventana de Word (Haz clic en cada número)
              </h2>
              <span className="text-xs text-slate-500">
                12 zonas clave interactivas · Haz clic en la ventana o en la lista
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Interactive Simulated Word Window (Left 8 cols) */}
              <div className="lg:col-span-8 bg-white border border-slate-300 rounded-xl overflow-hidden shadow-sm select-none">
                {/* 1-2-3 Top Title Bar */}
                <div className="bg-[#185ABD] text-white px-3 py-2 flex items-center justify-between gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setActiveHotspotId('quick-access')}
                    className={`flex items-center gap-2 px-2 py-1 rounded transition-colors cursor-pointer ${
                      activeHotspotId === 'quick-access'
                        ? 'bg-white text-[#185ABD] font-bold ring-2 ring-amber-300'
                        : 'hover:bg-white/15'
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-amber-400 text-slate-950 font-mono text-[11px] font-bold flex items-center justify-center">
                      1
                    </span>
                    <Save className="w-3.5 h-3.5" />
                    <Undo2 className="w-3.5 h-3.5" />
                    <Redo2 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveHotspotId('title-bar')}
                    className={`flex items-center gap-2 px-3 py-1 rounded transition-colors cursor-pointer ${
                      activeHotspotId === 'title-bar'
                        ? 'bg-white text-[#185ABD] font-bold ring-2 ring-amber-300'
                        : 'bg-white/10 hover:bg-white/20'
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-amber-400 text-slate-950 font-mono text-[11px] font-bold flex items-center justify-center">
                      2
                    </span>
                    <span className="truncate max-w-[160px] sm:max-w-none">
                      Informe_Ejecutivo.docx — Word
                    </span>
                    <Search className="w-3.5 h-3.5 opacity-80 hidden sm:inline" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveHotspotId('window-controls')}
                    className={`flex items-center gap-1.5 px-2 py-1 rounded transition-colors cursor-pointer ${
                      activeHotspotId === 'window-controls'
                        ? 'bg-white text-[#185ABD] font-bold ring-2 ring-amber-300'
                        : 'hover:bg-white/15'
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-amber-400 text-slate-950 font-mono text-[11px] font-bold flex items-center justify-center">
                      3
                    </span>
                    <Minus className="w-3 h-3" />
                    <Square className="w-3 h-3" />
                    <X className="w-3 h-3" />
                  </button>
                </div>

                {/* 4 Tabs Strip */}
                <button
                  type="button"
                  onClick={() => setActiveHotspotId('tabs')}
                  className={`w-full text-left px-3 py-1.5 border-b border-slate-200 flex items-center gap-3 overflow-x-auto text-xs transition-colors cursor-pointer ${
                    activeHotspotId === 'tabs'
                      ? 'bg-[#EFF6FF] ring-2 ring-inset ring-[#185ABD]'
                      : 'bg-[#F8FAFC] hover:bg-slate-100'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-[#185ABD] text-white font-mono text-[11px] font-bold flex items-center justify-center shrink-0">
                    4
                  </span>
                  {['Archivo', 'Inicio', 'Insertar', 'Diseño', 'Disposición', 'Referencias', 'Correspondencia', 'Revisar', 'Vista'].map(
                    (tab, idx) => (
                      <span
                        key={tab}
                        className={`whitespace-nowrap shrink-0 px-1.5 py-0.5 rounded ${
                          idx === 1
                            ? 'font-bold text-[#185ABD] border-b-2 border-[#185ABD]'
                            : 'text-slate-600'
                        }`}
                      >
                        {tab}
                      </span>
                    )
                  )}
                </button>

                {/* 5 Ribbon Area */}
                <button
                  type="button"
                  onClick={() => setActiveHotspotId('ribbon')}
                  className={`w-full text-left px-4 py-3 border-b border-slate-200 transition-colors cursor-pointer ${
                    activeHotspotId === 'ribbon'
                      ? 'bg-[#EFF6FF] ring-2 ring-inset ring-[#185ABD]'
                      : 'bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 overflow-x-auto">
                    <div className="flex items-center gap-4">
                      <span className="w-5 h-5 rounded-full bg-[#185ABD] text-white font-mono text-[11px] font-bold flex items-center justify-center shrink-0">
                        5
                      </span>
                      <div className="pr-4 border-r border-slate-200 text-[11px] text-slate-600 space-y-1 shrink-0">
                        <div className="font-semibold text-slate-800">Pegar · Copiar</div>
                        <div className="text-[10px] text-slate-400 text-center">Portapapeles</div>
                      </div>
                      <div className="pr-4 border-r border-slate-200 text-[11px] text-slate-600 space-y-1 shrink-0">
                        <div className="flex items-center gap-1.5 font-semibold text-slate-800">
                          <span className="px-1.5 py-0.5 border border-slate-200 rounded bg-white">
                            Calibri
                          </span>
                          <span className="px-1.5 py-0.5 border border-slate-200 rounded bg-white">
                            11
                          </span>
                          <span className="font-bold">N</span>
                          <span className="italic">K</span>
                          <span className="underline">S</span>
                        </div>
                        <div className="text-[10px] text-slate-400 text-center">Fuente</div>
                      </div>
                      <div className="pr-4 border-r border-slate-200 text-[11px] text-slate-600 space-y-1 shrink-0">
                        <div className="font-semibold text-slate-800">
                          • Viñetas · 1.2.3 · Justificar
                        </div>
                        <div className="text-[10px] text-slate-400 text-center">Párrafo</div>
                      </div>
                      <div className="text-[11px] text-slate-600 space-y-1 shrink-0">
                        <div className="font-semibold text-slate-800">
                          Normal · Título 1 · Título 2
                        </div>
                        <div className="text-[10px] text-slate-400 text-center">Estilos</div>
                      </div>
                    </div>
                  </div>
                </button>

                {/* 6 Ruler */}
                <button
                  type="button"
                  onClick={() => setActiveHotspotId('ruler')}
                  className={`w-full px-4 py-1 border-b border-slate-200 flex items-center gap-3 text-[10px] font-mono transition-colors cursor-pointer ${
                    activeHotspotId === 'ruler'
                      ? 'bg-[#EFF6FF] ring-2 ring-inset ring-[#185ABD] text-[#185ABD]'
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200/70'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-[#185ABD] text-white font-mono text-[11px] font-bold flex items-center justify-center shrink-0">
                    6
                  </span>
                  <div className="flex-1 flex items-center justify-between px-4 bg-white border border-slate-200 py-0.5">
                    <span>1</span>
                    <span>2</span>
                    <span>3</span>
                    <span>4</span>
                    <span>5</span>
                    <span>6</span>
                    <span>7</span>
                    <span>8</span>
                    <span>9</span>
                    <span>10</span>
                    <span>11</span>
                    <span>12</span>
                    <span>13</span>
                    <span>14</span>
                    <span>15 cm</span>
                  </div>
                </button>

                {/* 7-8-9 Workspace + Scrollbar */}
                <div className="bg-slate-200/70 p-5 sm:p-7 flex items-stretch gap-3 min-h-[260px]">
                  <div
                    onClick={() => setActiveHotspotId('workspace')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && setActiveHotspotId('workspace')}
                    className={`flex-1 bg-white shadow-sm border rounded p-6 sm:p-8 text-left transition-all cursor-pointer relative ${
                      activeHotspotId === 'workspace'
                        ? 'border-[#185ABD] ring-2 ring-[#185ABD]'
                        : 'border-slate-300 hover:border-[#185ABD]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#185ABD]">
                        <span className="w-5 h-5 rounded-full bg-[#185ABD] text-white font-mono text-[11px] font-bold flex items-center justify-center">
                          7
                        </span>
                        Área de trabajo (Hoja Carta)
                      </span>
                      <span className="text-[11px] text-slate-400">Encabezado del documento</span>
                    </div>

                    <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <p className="font-bold text-slate-900">
                        Informe Trimestral de Gestión Administrativa
                      </p>
                      <p>
                        En esta hoja blanca redactas cartas, memorandos, hojas de vida e informes.
                        Observa el punto de inserción parpadeante justo al final de esta línea
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveHotspotId('cursor');
                          }}
                          className={`inline-flex items-center gap-1 ml-1 px-1.5 py-0.5 rounded font-mono text-xs cursor-pointer ${
                            activeHotspotId === 'cursor'
                              ? 'bg-amber-300 text-slate-950 font-bold'
                              : 'bg-[#EFF6FF] text-[#185ABD] hover:bg-blue-100'
                          }`}
                        >
                          <span className="font-bold">|</span>
                          <span className="w-4 h-4 rounded-full bg-[#185ABD] text-white text-[10px] inline-flex items-center justify-center">
                            8
                          </span>
                        </button>
                      </p>
                    </div>
                  </div>

                  {/* 9 Scrollbar */}
                  <button
                    type="button"
                    onClick={() => setActiveHotspotId('scrollbar')}
                    className={`w-7 rounded flex flex-col items-center justify-between py-2 border transition-colors cursor-pointer ${
                      activeHotspotId === 'scrollbar'
                        ? 'bg-[#EFF6FF] border-[#185ABD] ring-2 ring-[#185ABD]'
                        : 'bg-slate-100 border-slate-300 hover:bg-slate-200'
                    }`}
                    title="Barra de desplazamiento vertical"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#185ABD] text-white font-mono text-[10px] font-bold flex items-center justify-center">
                      9
                    </span>
                    <div className="w-2.5 h-20 rounded-full bg-slate-400" />
                    <div className="w-2 h-2 rounded-full bg-slate-300" />
                  </button>
                </div>

                {/* 10-11-12 Status Bar */}
                <div className="bg-slate-100 border-t border-slate-200 px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-700">
                  <button
                    type="button"
                    onClick={() => setActiveHotspotId('status-bar')}
                    className={`flex items-center gap-2 px-2 py-1 rounded transition-colors cursor-pointer ${
                      activeHotspotId === 'status-bar'
                        ? 'bg-[#185ABD] text-white font-semibold'
                        : 'hover:bg-slate-200'
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-amber-400 text-slate-950 font-mono text-[10px] font-bold flex items-center justify-center">
                      10
                    </span>
                    <span>Página 1 de 2 · 348 palabras · Español (Colombia)</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveHotspotId('view-buttons')}
                      className={`flex items-center gap-1.5 px-2 py-1 rounded transition-colors cursor-pointer ${
                        activeHotspotId === 'view-buttons'
                          ? 'bg-[#185ABD] text-white font-semibold'
                          : 'hover:bg-slate-200'
                      }`}
                    >
                      <span className="w-5 h-5 rounded-full bg-amber-400 text-slate-950 font-mono text-[10px] font-bold flex items-center justify-center">
                        11
                      </span>
                      <BookOpen className="w-3.5 h-3.5" />
                      <Printer className="w-3.5 h-3.5" />
                      <Globe className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveHotspotId('zoom-control')}
                      className={`flex items-center gap-1.5 px-2 py-1 rounded transition-colors cursor-pointer ${
                        activeHotspotId === 'zoom-control'
                          ? 'bg-[#185ABD] text-white font-semibold'
                          : 'hover:bg-slate-200'
                      }`}
                    >
                      <span className="w-5 h-5 rounded-full bg-amber-400 text-slate-950 font-mono text-[10px] font-bold flex items-center justify-center">
                        12
                      </span>
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span className="font-mono tabular-nums">100%</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Detail Inspector Panel (Right 4 cols) */}
              <div className="lg:col-span-4 space-y-4">
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-mono tabular-nums font-semibold text-[#185ABD]">
                      Parte #{activeHotspot.number} de 12
                    </span>
                    <span>{activeHotspot.zone}</span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">{activeHotspot.name}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {activeHotspot.description}
                  </p>

                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <div className="text-xs font-semibold text-slate-900">Cómo usarla mejor:</div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {activeHotspot.howToUse}
                    </p>
                  </div>

                  {activeHotspot.shortcut && (
                    <div className="pt-2 text-xs text-slate-700">
                      <span className="font-semibold">Atajo rápido: </span>
                      <kbd className="font-mono px-2 py-0.5 bg-slate-100 border border-slate-300 rounded">
                        {activeHotspot.shortcut}
                      </kbd>
                    </div>
                  )}
                </div>

                {/* Quick selector grid for all 12 parts */}
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <div className="text-xs font-semibold text-slate-700 mb-3">
                    Saltar a cualquier parte de la ventana:
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {WINDOW_HOTSPOTS.map((spot) => (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setActiveHotspotId(spot.id)}
                        className={`text-left px-2.5 py-2 rounded-lg text-xs transition-colors truncate cursor-pointer ${
                          spot.id === activeHotspot.id
                            ? 'bg-[#185ABD] text-white font-semibold'
                            : 'text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <span className="font-mono mr-1.5">{spot.number}.</span>
                        {spot.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      ) : (
        /* Interactive 9-Tab Ribbon Menu Explorer */
        <section className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            {/* Simulated Word Ribbon Header */}
            <div className="bg-[#185ABD] px-4 py-2.5 flex items-center justify-between text-white text-xs">
              <span className="font-semibold flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Cinta de Opciones Interactiva — Haz clic en cada pestaña y herramienta
              </span>
              <span className="hidden sm:inline text-blue-100">9 pestañas principales</span>
            </div>

            {/* 9 Clickable Tabs */}
            <div className="bg-slate-50 border-b border-slate-200 px-3 pt-2 flex items-center gap-1 overflow-x-auto">
              {RIBBON_TABS.map((tab) => {
                const isActive = tab.id === activeRibbonTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleSelectTab(tab.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-t-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      tab.id === 'archivo' && !isActive
                        ? 'bg-[#185ABD]/10 text-[#185ABD] hover:bg-[#185ABD]/20'
                        : isActive
                        ? 'bg-white text-[#185ABD] border-t border-x border-slate-200 -mb-px'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Ribbon Tab Purpose & Tool Buttons */}
            <div className="p-6 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-slate-900">
                    Menú {activeRibbonTab.label}
                  </h2>
                  <p className="text-sm text-slate-600">{activeRibbonTab.purpose}</p>
                </div>
                <div className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 max-w-md">
                  <span className="font-semibold text-slate-900">¿Cuándo usarla? </span>
                  {activeRibbonTab.whenToUse}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left: Clickable Tools in this Tab */}
                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                  {activeRibbonTab.tools.map((tool) => {
                    const isSelected = tool.id === activeTool.id;
                    return (
                      <button
                        key={tool.id}
                        type="button"
                        onClick={() => setActiveToolId(tool.id)}
                        className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#EFF6FF] border-[#185ABD] text-slate-900'
                            : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                        }`}
                      >
                        <div className="text-[11px] font-medium text-slate-500">
                          Grupo {tool.group}
                          {tool.shortcut ? ` · ${tool.shortcut}` : ''}
                        </div>
                        <div
                          className={`mt-1 text-sm font-bold ${
                            isSelected ? 'text-[#185ABD]' : 'text-slate-900'
                          }`}
                        >
                          {tool.name}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Right: Selected Tool Detailed Guide */}
                <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 space-y-5">
                  <div>
                    <div className="text-xs font-medium text-slate-500">
                      Pestaña {activeRibbonTab.label} · Grupo {activeTool.group}
                    </div>
                    <h3 className="mt-1 text-xl font-bold text-slate-900">{activeTool.name}</h3>
                    <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                      {activeTool.description}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <div className="text-xs font-semibold text-slate-900">
                      Cómo aplicarlo paso a paso:
                    </div>
                    <ol className="space-y-2">
                      {activeTool.steps.map((step, index) => (
                        <li key={step} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <span className="w-5 h-5 rounded bg-white border border-slate-300 text-[#185ABD] font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {index + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Ejemplo práctico real
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">{activeTool.example}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    {activeTool.shortcut ? (
                      <div className="text-xs text-slate-700">
                        <span className="font-semibold">Comando rápido: </span>
                        <kbd className="font-mono px-2 py-0.5 bg-white border border-slate-300 rounded">
                          {activeTool.shortcut}
                        </kbd>
                      </div>
                    ) : (
                      <div className="text-xs text-slate-500">Acceso directo desde la Cinta</div>
                    )}

                    <button
                      type="button"
                      onClick={() => onNavigate('practica')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#185ABD] hover:text-[#103F91] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Probar en el Simulador de Word
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
