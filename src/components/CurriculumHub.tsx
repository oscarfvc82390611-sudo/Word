import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  ChevronRight,
  Keyboard,
  Layout,
  Award,
  AlertTriangle,
  Lightbulb,
} from 'lucide-react';
import { COURSE_MODULES } from '../data/curriculum';
import { GENERATED_ASSETS } from '../data/assets';
import { LearnerProgress, Lesson, MainSection } from '../types';
import { PWAInstallButton } from './PWAInstallButton';

interface CurriculumHubProps {
  progress: LearnerProgress;
  totalLessons: number;
  totalExercises: number;
  averageGrade: number | null;
  onToggleLesson: (lessonId: string) => void;
  onNavigate: (section: MainSection) => void;
  onOpenExercise: (exerciseId: string) => void;
  onOpenQuiz: (quizId: string) => void;
}

export function CurriculumHub({
  progress,
  totalLessons,
  totalExercises,
  averageGrade,
  onToggleLesson,
  onNavigate,
  onOpenExercise,
  onOpenQuiz,
}: CurriculumHubProps) {
  const [selectedModuleId, setSelectedModuleId] = useState<string>(COURSE_MODULES[0].id);
  const [selectedLessonId, setSelectedLessonId] = useState<string>(COURSE_MODULES[0].lessons[0].id);
  const [heroImgError, setHeroImgError] = useState(false);

  const activeModule =
    COURSE_MODULES.find((m) => m.id === selectedModuleId) ?? COURSE_MODULES[0];
  const activeLesson: Lesson =
    activeModule.lessons.find((l) => l.id === selectedLessonId) ?? activeModule.lessons[0];

  const handleModuleChange = (modId: string) => {
    setSelectedModuleId(modId);
    const mod = COURSE_MODULES.find((m) => m.id === modId);
    if (mod && mod.lessons.length > 0) {
      setSelectedLessonId(mod.lessons[0].id);
    }
  };

  const isLessonDone = progress.completedLessons.includes(activeLesson.id);
  const completionPct =
    totalLessons > 0
      ? Math.round((progress.completedLessons.length / totalLessons) * 100)
      : 0;

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Section: Balanced 2-column split */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="text-xs font-semibold tracking-wide text-[#185ABD]">
                Academia Interactiva de Microsoft Word · Curso Completo Paso a Paso
              </div>

              <h1
                className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-slate-900 leading-[1.12] tracking-tight max-w-2xl"
                style={{ textWrap: 'balance' }}
              >
                Domina Microsoft Word desde cero hasta nivel profesional
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Aprende paso a paso cómo entrar y reconocer cada menú de Word, redactar cartas,
                memorandos, hojas de vida, cotizaciones e inventarios en tablas con fórmulas,
                dominar viñetas, columnas periodísticas, tamaño Carta y Oficio, encabezados,
                numeración, imágenes de fondo y todos los comandos rápidos con simulador y
                evaluaciones calificadas.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('practica')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#185ABD] hover:bg-[#103F91] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Abrir Taller Simulador
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('interfaz')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explorar Partes y Menús
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('atajos')}
                  className="inline-flex items-center gap-2 px-4 py-3 text-slate-700 hover:text-[#185ABD] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Ver 36 Comandos Rápidos
                  <ChevronRight className="w-4 h-4" />
                </button>
                <PWAInstallButton variant="hero" />
              </div>
            </div>

            <div className="lg:col-span-5 flex">
              <div className="relative w-full min-h-[260px] lg:h-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                {!heroImgError ? (
                  <img
                    src={GENERATED_ASSETS.heroWorkspace}
                    alt="Escritorio moderno con portátil y documentos profesionales redactados en Microsoft Word"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EFF6FF] to-slate-100">
                    <BookOpen className="w-10 h-10 text-[#185ABD] mb-3" />
                    <p className="text-sm font-semibold text-slate-800">
                      Entorno Práctico de Microsoft Word
                    </p>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-5">
                  <p className="text-xs text-slate-200">
                    {COURSE_MODULES.length} módulos guiados · 36 atajos con ejemplos · {totalExercises} ejercicios en simulador real
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Learner Progress Strip (Full width below hero split) */}
          <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <div className="text-xs font-medium text-slate-500">Lecciones completadas</div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-2xl font-bold font-mono tabular-nums text-slate-900">
                  {progress.completedLessons.length}/{totalLessons}
                </span>
                <span className="text-xs font-mono tabular-nums text-[#185ABD] font-medium">
                  {completionPct}%
                </span>
              </div>
            </div>

            <div>
              <div className="text-xs font-medium text-slate-500">Ejercicios prácticos</div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-2xl font-bold font-mono tabular-nums text-slate-900">
                  {progress.completedExercises.length}/{totalExercises}
                </span>
                <span className="text-xs text-slate-500">misiones</span>
              </div>
            </div>

            <div>
              <div className="text-xs font-medium text-slate-500">Atajos dominados</div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-2xl font-bold font-mono tabular-nums text-slate-900">
                  {progress.masteredShortcuts.length}
                </span>
                <span className="text-xs text-slate-500">practicados</span>
              </div>
            </div>

            <div>
              <div className="text-xs font-medium text-slate-500">Promedio de evaluaciones</div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-2xl font-bold font-mono tabular-nums text-slate-900">
                  {averageGrade !== null ? `${averageGrade}%` : 'Sin notas'}
                </span>
                <span className="text-xs font-mono tabular-nums text-slate-500">
                  {averageGrade !== null ? `(${((averageGrade / 100) * 5).toFixed(1)} / 5.0)` : 'Inicia un test'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Curriculum Interactive Two-Zone Workspace */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Ruta de Aprendizaje Paso a Paso
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Selecciona un módulo a la izquierda para estudiar cada procedimiento con rutas exactas
              de menú, consejos clave y ejercicios prácticos.
            </p>
          </div>
          <div className="text-xs text-slate-500 whitespace-nowrap">
            {COURSE_MODULES.length} Módulos · {totalLessons} Lecciones detalladas
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Module Navigator */}
          <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden">
            {COURSE_MODULES.map((mod) => {
              const isSelected = mod.id === activeModule.id;
              const modDoneCount = mod.lessons.filter((l) =>
                progress.completedLessons.includes(l.id)
              ).length;
              const allDone = modDoneCount === mod.lessons.length;

              return (
                <div key={mod.id} className={isSelected ? 'bg-[#F8FAFC]' : 'bg-white'}>
                  <button
                    type="button"
                    onClick={() => handleModuleChange(mod.id)}
                    className="w-full text-left px-5 py-4 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span>
                        Módulo {mod.number} · {mod.level}
                      </span>
                      <span className="font-mono tabular-nums">
                        {modDoneCount}/{mod.lessons.length}
                      </span>
                    </div>
                    <div
                      className={`mt-1 text-sm font-semibold leading-snug ${
                        isSelected ? 'text-[#185ABD]' : 'text-slate-900'
                      }`}
                    >
                      {mod.title}
                    </div>
                    {allDone && (
                      <div className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Módulo completado
                      </div>
                    )}
                  </button>

                  {isSelected && (
                    <div className="px-4 pb-4 space-y-1">
                      {mod.lessons.map((lesson) => {
                        const lessonActive = lesson.id === activeLesson.id;
                        const done = progress.completedLessons.includes(lesson.id);
                        return (
                          <button
                            key={lesson.id}
                            type="button"
                            onClick={() => setSelectedLessonId(lesson.id)}
                            className={`w-full text-left px-3 py-2.5 rounded-lg text-xs flex items-start gap-2.5 transition-colors cursor-pointer ${
                              lessonActive
                                ? 'bg-[#185ABD] text-white font-semibold'
                                : 'text-slate-700 hover:bg-slate-200/70'
                            }`}
                          >
                            {done ? (
                              <CheckCircle2
                                className={`w-4 h-4 shrink-0 mt-0.5 ${
                                  lessonActive ? 'text-white' : 'text-emerald-600'
                                }`}
                              />
                            ) : (
                              <Circle
                                className={`w-4 h-4 shrink-0 mt-0.5 ${
                                  lessonActive ? 'text-blue-200' : 'text-slate-400'
                                }`}
                              />
                            )}
                            <span className="leading-snug">
                              {lesson.number} {lesson.title}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </aside>

          {/* Right Column: Active Step-by-Step Lesson Reader */}
          <article className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-8">
            <div className="border-b border-slate-200 pb-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs font-medium text-slate-500">
                  Módulo {activeModule.number} · Lección {activeLesson.number} ·{' '}
                  {activeLesson.duration} · Nivel {activeModule.level}
                </div>
                <button
                  type="button"
                  onClick={() => onToggleLesson(activeLesson.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isLessonDone
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                      : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {isLessonDone ? 'Lección completada' : 'Marcar como completada'}
                </button>
              </div>

              <h3 className="mt-3 text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                {activeLesson.title}
              </h3>
              <p className="mt-2 text-base text-slate-600 leading-relaxed">
                {activeLesson.summary}
              </p>

              <div className="mt-4 pt-4 border-t border-slate-100 text-sm text-slate-700">
                <span className="font-semibold text-slate-900">Objetivo práctico: </span>
                {activeLesson.objective}
              </div>
            </div>

            {/* Numbered Step-by-Step Instructions */}
            <div className="space-y-6">
              <h4 className="text-lg font-bold text-slate-900">
                Procedimiento paso a paso en Microsoft Word
              </h4>

              <ol className="space-y-5">
                {activeLesson.steps.map((step, idx) => (
                  <li
                    key={step.title}
                    className="flex gap-4 pb-5 border-b border-slate-100 last:border-b-0 last:pb-0"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#185ABD] font-mono tabular-nums font-bold text-sm flex items-center justify-center shrink-0">
                      {idx + 1}
                    </div>
                    <div className="space-y-2 flex-1 min-w-0">
                      <h5 className="text-base font-semibold text-slate-900">{step.title}</h5>
                      <p className="text-sm text-slate-700 leading-relaxed">{step.instruction}</p>

                      {(step.wordPath || step.shortcut) && (
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 text-xs">
                          {step.wordPath && (
                            <div className="text-slate-600">
                              <span className="font-semibold text-slate-800">Ruta en Word: </span>
                              <span className="font-mono text-[#185ABD]">{step.wordPath}</span>
                            </div>
                          )}
                          {step.shortcut && (
                            <div className="text-slate-600">
                              <span className="font-semibold text-slate-800">Atajo: </span>
                              <kbd className="font-mono px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded text-slate-800">
                                {step.shortcut}
                              </kbd>
                            </div>
                          )}
                        </div>
                      )}

                      {step.tip && (
                        <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
                          <span className="font-semibold text-slate-900">Consejo: </span>
                          {step.tip}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Common Mistake & Pro Tip Pair (Clean hairline cards, no thick left borders) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-lg bg-amber-50/60 border border-amber-200 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-900">
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                  Error frecuente que debes evitar
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {activeLesson.commonMistake}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#EFF6FF]/70 border border-blue-200 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#103F91]">
                  <Lightbulb className="w-4 h-4 text-[#185ABD] shrink-0" />
                  Truco profesional
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{activeLesson.proTip}</p>
              </div>
            </div>

            {/* Contextual Action Bar */}
            <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                {activeLesson.relatedExerciseId && (
                  <button
                    type="button"
                    onClick={() => onOpenExercise(activeLesson.relatedExerciseId!)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#185ABD] hover:bg-[#103F91] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Layout className="w-4 h-4" />
                    Practicar este tema en el Simulador
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onOpenQuiz(activeLesson.relatedQuizId ?? activeModule.quizId)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Award className="w-4 h-4 text-[#185ABD]" />
                  Tomar evaluación de este tema
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  const idx = activeModule.lessons.findIndex((l) => l.id === activeLesson.id);
                  if (idx < activeModule.lessons.length - 1) {
                    setSelectedLessonId(activeModule.lessons[idx + 1].id);
                  } else {
                    const modIdx = COURSE_MODULES.findIndex((m) => m.id === activeModule.id);
                    if (modIdx < COURSE_MODULES.length - 1) {
                      handleModuleChange(COURSE_MODULES[modIdx + 1].id);
                    }
                  }
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#185ABD] hover:text-[#103F91] cursor-pointer whitespace-nowrap shrink-0"
              >
                Siguiente lección
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* Quick Access Feature Strip */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button
            type="button"
            onClick={() => onNavigate('documentos')}
            className="text-left p-6 bg-white border border-slate-200 rounded-xl hover:border-[#185ABD]/50 transition-colors cursor-pointer space-y-2"
          >
            <div className="text-xs font-medium text-slate-500">
              10 Modelos reales · Paso a paso
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Cartas, CV, Cotizaciones, Inventarios y Portadas
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Consulta las medidas exactas, tablas con fórmulas, imágenes de fondo con texto encima
              y carga cada modelo en el simulador.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onOpenExercise('ex-proyecto-final')}
            className="text-left p-6 bg-white border border-[#185ABD]/40 rounded-xl hover:border-[#185ABD] transition-colors cursor-pointer space-y-2"
          >
            <div className="text-xs font-medium text-[#185ABD]">
              Prueba Maestra · 10 Requisitos Integrados
            </div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Layout className="w-5 h-5 text-[#185ABD]" />
              Proyecto Final Integrador
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Comprueba tu dominio real de todo Word construyendo un Dosier Empresarial Completo que
              integra cada tema del curso.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('evaluacion')}
            className="text-left p-6 bg-white border border-slate-200 rounded-xl hover:border-[#185ABD]/50 transition-colors cursor-pointer space-y-2"
          >
            <div className="text-xs font-medium text-slate-500">
              9 Pruebas + Examen Final (18 preguntas) · Diploma
            </div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-[#185ABD]" />
              Evaluaciones y Calificación
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Mide tu progreso real con retroalimentación detallada en cada pregunta, boletín de
              notas y certificado imprimible.
            </p>
          </button>
        </div>
      </section>
    </div>
  );
}
