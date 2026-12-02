import { useState, useEffect } from 'react';
import {
  Award,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Printer,
  ArrowRight,
  ClipboardCheck,
  User,
} from 'lucide-react';
import { EVALUATION_QUIZZES } from '../data/evaluationsData';
import { GENERATED_ASSETS } from '../data/assets';
import { LearnerProgress, QuizAttempt, QuizModule } from '../types';

interface EvaluationsCenterProps {
  initialQuizId?: string | null;
  progress: LearnerProgress;
  totalLessons: number;
  totalExercises: number;
  onSaveQuizAttempt: (attempt: QuizAttempt) => void;
  onUpdateStudentName: (name: string) => void;
  onResetProgress: () => void;
  onOpenExercise: (exerciseId: string) => void;
}

export function EvaluationsCenter({
  initialQuizId,
  progress,
  totalLessons,
  totalExercises,
  onSaveQuizAttempt,
  onUpdateStudentName,
  onResetProgress,
  onOpenExercise,
}: EvaluationsCenterProps) {
  const [view, setView] = useState<'lista' | 'examen' | 'boletin'>(
    initialQuizId ? 'examen' : 'lista'
  );
  const [activeQuizId, setActiveQuizId] = useState<string>(
    initialQuizId ?? EVALUATION_QUIZZES[0].id
  );
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizFinished, setQuizFinished] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const activeQuiz: QuizModule =
    EVALUATION_QUIZZES.find((q) => q.id === activeQuizId) ?? EVALUATION_QUIZZES[0];

  useEffect(() => {
    if (initialQuizId) {
      startQuiz(initialQuizId);
    }
  }, [initialQuizId]);

  const startQuiz = (quizId: string) => {
    setActiveQuizId(quizId);
    setQuestionIdx(0);
    setSelectedOption(null);
    setAnswers({});
    setQuizFinished(false);
    setView('examen');
  };

  const currentQuestion = activeQuiz.questions[questionIdx];
  const hasAnsweredCurrent = selectedOption !== null;

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnsweredCurrent) return;
    setSelectedOption(optionIndex);
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));
  };

  const handleNextQuestion = () => {
    if (questionIdx < activeQuiz.questions.length - 1) {
      setQuestionIdx((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      const correctCount = activeQuiz.questions.reduce(
        (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
        0
      );
      const totalCount = activeQuiz.questions.length;
      const scorePercent = Math.round((correctCount / totalCount) * 100);
      const passed = scorePercent >= activeQuiz.passingScore;

      onSaveQuizAttempt({
        quizId: activeQuiz.id,
        scorePercent,
        correctCount,
        totalCount,
        passed,
        completedAt: new Date().toLocaleDateString('es-ES', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
      });
      setQuizFinished(true);
    }
  };

  const attemptsList = Object.values(progress.quizAttempts);
  const passedQuizzesCount = attemptsList.filter((a) => a.passed).length;
  const averagePercent =
    attemptsList.length > 0
      ? Math.round(
          attemptsList.reduce((acc, item) => acc + item.scorePercent, 0) / attemptsList.length
        )
      : 0;
  const gradeOutOf5 = ((averagePercent / 100) * 5).toFixed(1);

  const capstoneCompleted = progress.completedExercises.includes('ex-proyecto-final');

  const levelLabel =
    (passedQuizzesCount >= 8 || progress.quizAttempts['quiz-examen-final']?.passed) &&
    capstoneCompleted
      ? 'Maestro Certificado en Word'
      : passedQuizzesCount >= 8 || progress.quizAttempts['quiz-examen-final']?.passed
      ? 'Experto en Word (Falta Proyecto Final)'
      : passedQuizzesCount >= 5
      ? 'Nivel Avanzado'
      : passedQuizzesCount >= 2
      ? 'Nivel Intermedio'
      : 'Nivel en Formación';

  const latestAttempt = progress.quizAttempts[activeQuiz.id];

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 pb-16">
      {/* Header & Sub-navigation */}
      <div className="no-print flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-semibold text-[#185ABD]">
            Sistema de Evaluaciones Calificadas y Certificación · Escala 0–100% y 0.0–5.0
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Evaluaciones por Módulo, Examen Final y Boletín de Notas
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Pon a prueba lo aprendido en cada módulo con retroalimentación inmediata en cada
            respuesta, consulta tu promedio acumulado y genera tu certificado imprimible.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start">
          <button
            type="button"
            onClick={() => setView('lista')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              view === 'lista' || view === 'examen'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Evaluaciones ({passedQuizzesCount}/{EVALUATION_QUIZZES.length})
          </button>
          <button
            type="button"
            onClick={() => setView('boletin')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              view === 'boletin'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Boletín y Certificado
          </button>
        </div>
      </div>

      {/* VIEW 1: Evaluations Directory */}
      {view === 'lista' && (
        <div className="space-y-8">
          {/* Summary Strip */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <div className="text-xs text-slate-500">Evaluaciones aprobadas</div>
              <div className="mt-1 text-2xl font-bold font-mono tabular-nums text-slate-900">
                {passedQuizzesCount} / {EVALUATION_QUIZZES.length}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Promedio general</div>
              <div className="mt-1 text-2xl font-bold font-mono tabular-nums text-[#185ABD]">
                {attemptsList.length > 0 ? `${averagePercent}%` : '—'}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Nota equivalente (0.0 a 5.0)</div>
              <div className="mt-1 text-2xl font-bold font-mono tabular-nums text-slate-900">
                {attemptsList.length > 0 ? gradeOutOf5 : '—'}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Nivel alcanzado</div>
              <div className="mt-1 text-base font-bold text-slate-900">{levelLabel}</div>
            </div>
          </div>

          {/* Capstone Final Project Spotlight Card */}
          <div className="bg-[#EFF6FF]/80 border border-[#185ABD]/40 rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-xs font-semibold text-[#185ABD] flex items-center gap-2">
                <span>Proyecto Final Integrador · Evaluación Práctica Completa</span>
                {capstoneCompleted && (
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Aprobado
                  </span>
                )}
              </div>
              <h2 className="text-xl font-bold text-slate-900">
                Proyecto Final: Dosier Empresarial Completo en Word (10 requisitos)
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                Aplica todos los temas vistos en el curso en un solo documento real: tamaño de
                papel, formato, lista multinivel, tabla de cotización o inventario con fórmula{' '}
                <span className="font-mono font-semibold">=SUM(ABOVE)</span>, encabezado sin
                portada, imagen de fondo y texto encima de la imagen.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenExercise('ex-proyecto-final')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#185ABD] hover:bg-[#103F91] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-center"
            >
              {capstoneCompleted ? 'Revisar Proyecto Final' : 'Realizar Proyecto Final'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Quiz Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {EVALUATION_QUIZZES.map((quiz) => {
              const attempt = progress.quizAttempts[quiz.id];
              return (
                <div
                  key={quiz.id}
                  className={`bg-white border rounded-xl p-6 flex flex-col justify-between gap-5 ${
                    quiz.isFinalExam ? 'md:col-span-2 border-[#185ABD]' : 'border-slate-200'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <span>
                        {quiz.isFinalExam ? 'Certificación Integral' : 'Evaluación Temática'} ·{' '}
                        {quiz.questions.length} preguntas · Aprueba con {quiz.passingScore}%
                      </span>

                      {attempt && (
                        <span
                          className={`inline-flex items-center gap-1 font-semibold font-mono tabular-nums ${
                            attempt.passed ? 'text-emerald-700' : 'text-amber-700'
                          }`}
                        >
                          {attempt.passed ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5" />
                          )}
                          {attempt.scorePercent}% ({attempt.passed ? 'Aprobado' : 'Reforzar'})
                        </span>
                      )}
                    </div>

                    <h2 className="text-lg font-bold text-slate-900">{quiz.title}</h2>
                    <p className="text-sm text-slate-600">{quiz.subtitle}</p>
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-100">
                    <span className="text-xs text-slate-500">
                      {attempt
                        ? `Último intento: ${attempt.correctCount}/${attempt.totalCount} correctas · ${attempt.completedAt}`
                        : 'Aún no presentada'}
                    </span>

                    <button
                      type="button"
                      onClick={() => startQuiz(quiz.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        quiz.isFinalExam
                          ? 'bg-[#185ABD] hover:bg-[#103F91] text-white'
                          : 'bg-slate-900 hover:bg-slate-800 text-white'
                      }`}
                    >
                      {attempt ? 'Repetir evaluación' : 'Iniciar evaluación'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 2: Interactive Exam Runner */}
      {view === 'examen' && (
        <div className="max-w-3xl mx-auto">
          {!quizFinished ? (
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <div className="text-xs text-slate-500">{activeQuiz.title}</div>
                  <div className="mt-0.5 text-sm font-bold text-slate-900 font-mono tabular-nums">
                    Pregunta {questionIdx + 1} de {activeQuiz.questions.length}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setView('lista')}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Volver a evaluaciones
                </button>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#185ABD] transition-all duration-200"
                  style={{
                    width: `${Math.round(((questionIdx + 1) / activeQuiz.questions.length) * 100)}%`,
                  }}
                />
              </div>

              <h2 className="text-xl font-bold text-slate-900 leading-snug">
                {currentQuestion.question}
              </h2>

              <div className="space-y-3">
                {currentQuestion.options.map((opt, idx) => {
                  const isPicked = selectedOption === idx;
                  const isRight = idx === currentQuestion.correctIndex;
                  let styleClass =
                    'bg-white border-slate-200 text-slate-800 hover:border-[#185ABD]/60 hover:bg-slate-50';

                  if (hasAnsweredCurrent) {
                    if (isRight) {
                      styleClass = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                    } else if (isPicked && !isRight) {
                      styleClass = 'bg-red-50 border-red-400 text-red-900';
                    } else {
                      styleClass = 'bg-slate-50 border-slate-200 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={hasAnsweredCurrent}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left p-4 rounded-xl border text-sm flex items-start gap-3 transition-colors ${
                        hasAnsweredCurrent ? 'cursor-default' : 'cursor-pointer'
                      } ${styleClass}`}
                    >
                      <span className="w-6 h-6 rounded-md border border-current/25 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="leading-relaxed flex-1">{opt}</span>
                      {hasAnsweredCurrent && isRight && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      )}
                      {hasAnsweredCurrent && isPicked && !isRight && (
                        <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnsweredCurrent && (
                <div
                  className={`p-4 rounded-xl border text-xs leading-relaxed space-y-1.5 ${
                    selectedOption === currentQuestion.correctIndex
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <div className="font-bold">
                    {selectedOption === currentQuestion.correctIndex
                      ? 'Respuesta correcta'
                      : 'Respuesta incorrecta — Aprende por qué:'}
                  </div>
                  <p>{currentQuestion.explanation}</p>
                </div>
              )}

              <div className="pt-4 border-t border-slate-200 flex justify-end">
                <button
                  type="button"
                  disabled={!hasAnsweredCurrent}
                  onClick={handleNextQuestion}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    hasAnsweredCurrent
                      ? 'bg-[#185ABD] hover:bg-[#103F91] text-white cursor-pointer'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  {questionIdx < activeQuiz.questions.length - 1
                    ? 'Siguiente pregunta'
                    : 'Finalizar y ver calificación'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* Quiz Result Summary */
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-[#EFF6FF] text-[#185ABD] flex items-center justify-center mx-auto">
                <Award className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-500">{activeQuiz.title}</div>
                <h2 className="text-3xl font-extrabold text-slate-900 font-mono tabular-nums">
                  {latestAttempt?.scorePercent ?? 0}%{' '}
                  <span className="text-lg font-medium text-slate-500">
                    ({(((latestAttempt?.scorePercent ?? 0) / 100) * 5).toFixed(1)} / 5.0)
                  </span>
                </h2>
                <p
                  className={`text-sm font-semibold ${
                    latestAttempt?.passed ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {latestAttempt?.passed
                    ? '¡Evaluación aprobada! Tu calificación ha sido guardada en tu boletín.'
                    : `Obtuviste ${latestAttempt?.correctCount} de ${latestAttempt?.totalCount}. Repasa las lecciones e intenta superar el ${activeQuiz.passingScore}%.`}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => startQuiz(activeQuiz.id)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-semibold rounded-lg cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Intentar de nuevo
                </button>
                <button
                  type="button"
                  onClick={() => setView('lista')}
                  className="px-4 py-2.5 bg-[#185ABD] hover:bg-[#103F91] text-white text-xs font-semibold rounded-lg cursor-pointer"
                >
                  Ver todas las evaluaciones
                </button>
                <button
                  type="button"
                  onClick={() => setView('boletin')}
                  className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg cursor-pointer"
                >
                  Ir a mi Boletín y Certificado
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* VIEW 3: Grade Report Card & Printable Certificate */}
      {view === 'boletin' && (
        <div className="space-y-8">
          {/* Student Profile & Controls */}
          <div className="no-print bg-white border border-slate-200 rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1 max-w-md space-y-1.5">
              <label
                htmlFor="student-name-input"
                className="text-xs font-semibold text-slate-700 flex items-center gap-1.5"
              >
                <User className="w-3.5 h-3.5 text-[#185ABD]" />
                Nombre completo del estudiante (aparecerá en tu Certificado)
              </label>
              <input
                id="student-name-input"
                type="text"
                value={progress.studentName}
                onChange={(e) => onUpdateStudentName(e.target.value)}
                placeholder="Escribe tu nombre y apellidos..."
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#185ABD]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#185ABD] hover:bg-[#103F91] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Imprimir / Guardar Certificado PDF
              </button>

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="px-3.5 py-2.5 text-xs font-medium text-slate-600 hover:text-red-700 border border-slate-200 rounded-lg cursor-pointer"
                >
                  Reiniciar progreso
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onResetProgress();
                      setConfirmReset(false);
                    }}
                    className="px-3 py-2 bg-red-600 text-white text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    Confirmar borrado
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-3 py-2 text-xs text-slate-600 cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Academic Gradebook Table */}
          <div className="no-print bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <ClipboardCheck className="w-4 h-4 text-[#185ABD]" />
                Boletín Detallado de Calificaciones
              </h2>
              <span className="text-xs font-mono tabular-nums text-slate-500">
                Lecciones: {progress.completedLessons.length}/{totalLessons} · Ejercicios:{' '}
                {progress.completedExercises.length}/{totalExercises}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                  <tr>
                    <th className="px-6 py-3 font-semibold">Evaluación</th>
                    <th className="px-6 py-3 font-semibold">Estado</th>
                    <th className="px-6 py-3 font-semibold text-right">Aciertos</th>
                    <th className="px-6 py-3 font-semibold text-right">Calificación</th>
                    <th className="px-6 py-3 font-semibold text-right">Escala 5.0</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {EVALUATION_QUIZZES.map((quiz) => {
                    const attempt = progress.quizAttempts[quiz.id];
                    return (
                      <tr key={quiz.id} className="hover:bg-slate-50/70">
                        <td className="px-6 py-3.5 font-medium text-slate-900">{quiz.title}</td>
                        <td className="px-6 py-3.5 text-xs">
                          {attempt ? (
                            <span
                              className={`inline-flex items-center gap-1 font-semibold ${
                                attempt.passed ? 'text-emerald-700' : 'text-amber-700'
                              }`}
                            >
                              {attempt.passed ? (
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              ) : (
                                <XCircle className="w-3.5 h-3.5" />
                              )}
                              {attempt.passed ? 'Aprobada' : 'En refuerzo'}
                            </span>
                          ) : (
                            <span className="text-slate-400">Pendiente</span>
                          )}
                        </td>
                        <td className="px-6 py-3.5 text-right font-mono tabular-nums text-xs text-slate-600">
                          {attempt ? `${attempt.correctCount}/${attempt.totalCount}` : '—'}
                        </td>
                        <td className="px-6 py-3.5 text-right font-mono tabular-nums font-semibold text-slate-900">
                          {attempt ? `${attempt.scorePercent}%` : '—'}
                        </td>
                        <td className="px-6 py-3.5 text-right font-mono tabular-nums text-slate-700">
                          {attempt ? ((attempt.scorePercent / 100) * 5).toFixed(1) : '—'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Printable Certificate Preview */}
          <div className="print-only-certificate relative bg-[#FDFCF7] border-4 border-double border-[#185ABD] rounded-xl p-8 sm:p-12 text-center overflow-hidden shadow-sm">
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-10">
              <img
                src={GENERATED_ASSETS.watermarkEmblem}
                alt="Emblema académico AulaWord"
                referrerPolicy="no-referrer"
                className="w-72 h-72 object-contain"
              />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <div className="text-xs font-semibold tracking-widest text-[#185ABD]">
                AULAWORD · ACADEMIA INTERACTIVA DE MICROSOFT WORD
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                CONSTANCIA DE DESEMPEÑO Y APRENDIZAJE
              </h2>
              <p className="text-sm text-slate-600">Se certifica que el estudiante</p>

              <div className="py-2 border-b-2 border-[#185ABD]/30 text-2xl sm:text-3xl font-bold text-[#103F91]">
                {progress.studentName.trim() || 'Estudiante de AulaWord'}
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">
                Ha cursado el programa integral de Microsoft Word abarcando interfaz y menús,
                creación de cartas, memorandos, hojas de vida, tablas profesionales para
                cotizaciones e inventarios con fórmulas, numeración y viñetas multinivel, columnas
                periodísticas, configuración tamaño Carta y Oficio, encabezados, numeración,
                imágenes de fondo con texto encima, comandos rápidos y Proyecto Final Integrador.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 text-xs border-t border-slate-200">
                <div>
                  <div className="text-slate-500">Promedio de notas</div>
                  <div className="mt-1 font-mono tabular-nums font-bold text-slate-900 text-base">
                    {attemptsList.length > 0 ? `${averagePercent}% (${gradeOutOf5}/5.0)` : 'En curso'}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500">Ejercicios prácticos</div>
                  <div className="mt-1 font-mono tabular-nums font-bold text-slate-900 text-base">
                    {progress.completedExercises.length} / {totalExercises}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500">Proyecto Final</div>
                  <div
                    className={`mt-1 font-bold text-sm ${
                      capstoneCompleted ? 'text-emerald-700' : 'text-slate-600'
                    }`}
                  >
                    {capstoneCompleted ? 'Aprobado ✓' : 'Pendiente'}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500">Nivel alcanzado</div>
                  <div className="mt-1 font-bold text-[#185ABD] text-sm">{levelLabel}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
