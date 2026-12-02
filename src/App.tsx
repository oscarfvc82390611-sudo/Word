import { useState, useEffect, useMemo } from 'react';
import { TopBar } from './components/TopBar';
import { CurriculumHub } from './components/CurriculumHub';
import { WordInterfaceExplorer } from './components/WordInterfaceExplorer';
import { DocumentTemplatesStudio } from './components/DocumentTemplatesStudio';
import { ShortcutsTrainer } from './components/ShortcutsTrainer';
import { WordSimulatorLab } from './components/WordSimulatorLab';
import { EvaluationsCenter } from './components/EvaluationsCenter';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { COURSE_MODULES } from './data/curriculum';
import { PRACTICAL_EXERCISES } from './data/exercisesData';
import { LearnerProgress, MainSection, QuizAttempt, WordSimState } from './types';

const STORAGE_KEY = 'aulaword_learner_progress_v1';

const DEFAULT_PROGRESS: LearnerProgress = {
  studentName: '',
  completedLessons: [],
  completedExercises: [],
  masteredShortcuts: [],
  quizAttempts: {},
};

function loadProgress(): LearnerProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<LearnerProgress>;
    return {
      studentName: typeof parsed.studentName === 'string' ? parsed.studentName : '',
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      completedExercises: Array.isArray(parsed.completedExercises) ? parsed.completedExercises : [],
      masteredShortcuts: Array.isArray(parsed.masteredShortcuts) ? parsed.masteredShortcuts : [],
      quizAttempts:
        parsed.quizAttempts && typeof parsed.quizAttempts === 'object' ? parsed.quizAttempts : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<MainSection>('curso');
  const [progress, setProgress] = useState<LearnerProgress>(loadProgress);
  const [targetExerciseId, setTargetExerciseId] = useState<string | null>(null);
  const [targetQuizId, setTargetQuizId] = useState<string | null>(null);
  const [customSimPreset, setCustomSimPreset] = useState<{
    state: WordSimState;
    title: string;
  } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [progress]);

  const totalLessons = useMemo(
    () => COURSE_MODULES.reduce((sum, mod) => sum + mod.lessons.length, 0),
    []
  );

  const averageGrade = useMemo(() => {
    const attempts = Object.values(progress.quizAttempts);
    if (attempts.length === 0) return null;
    return Math.round(
      attempts.reduce((sum, item) => sum + item.scorePercent, 0) / attempts.length
    );
  }, [progress.quizAttempts]);

  const navigateTo = (section: MainSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleLesson = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      return {
        ...prev,
        completedLessons: exists
          ? prev.completedLessons.filter((id) => id !== lessonId)
          : [...prev.completedLessons, lessonId],
      };
    });
  };

  const handleCompleteExercise = (exerciseId: string) => {
    setProgress((prev) => {
      if (prev.completedExercises.includes(exerciseId)) return prev;
      return {
        ...prev,
        completedExercises: [...prev.completedExercises, exerciseId],
      };
    });
  };

  const handleMarkShortcutMastered = (shortcutId: string) => {
    setProgress((prev) => {
      if (prev.masteredShortcuts.includes(shortcutId)) return prev;
      return {
        ...prev,
        masteredShortcuts: [...prev.masteredShortcuts, shortcutId],
      };
    });
  };

  const handleSaveQuizAttempt = (attempt: QuizAttempt) => {
    setProgress((prev) => ({
      ...prev,
      quizAttempts: {
        ...prev.quizAttempts,
        [attempt.quizId]: attempt,
      },
    }));
  };

  const handleUpdateStudentName = (name: string) => {
    setProgress((prev) => ({ ...prev, studentName: name }));
  };

  const handleResetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
  };

  const handleOpenExercise = (exerciseId: string) => {
    setCustomSimPreset(null);
    setTargetExerciseId(exerciseId);
    navigateTo('practica');
  };

  const handleOpenQuiz = (quizId: string) => {
    setTargetQuizId(quizId);
    navigateTo('evaluacion');
  };

  const handleLoadDocumentInSimulator = (preset: WordSimState, docTitle: string) => {
    setTargetExerciseId(null);
    setCustomSimPreset({ state: preset, title: docTitle });
    navigateTo('practica');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <TopBar activeSection={activeSection} onNavigate={navigateTo} />

      <main className="flex-1">
        {activeSection === 'curso' && (
          <CurriculumHub
            progress={progress}
            totalLessons={totalLessons}
            totalExercises={PRACTICAL_EXERCISES.length}
            averageGrade={averageGrade}
            onToggleLesson={handleToggleLesson}
            onNavigate={navigateTo}
            onOpenExercise={handleOpenExercise}
            onOpenQuiz={handleOpenQuiz}
          />
        )}

        {activeSection === 'interfaz' && (
          <WordInterfaceExplorer onNavigate={navigateTo} />
        )}

        {activeSection === 'documentos' && (
          <DocumentTemplatesStudio onLoadInSimulator={handleLoadDocumentInSimulator} />
        )}

        {activeSection === 'atajos' && (
          <ShortcutsTrainer
            masteredShortcuts={progress.masteredShortcuts}
            onMarkMastered={handleMarkShortcutMastered}
          />
        )}

        {activeSection === 'practica' && (
          <WordSimulatorLab
            initialExerciseId={targetExerciseId}
            customPreset={customSimPreset}
            completedExercises={progress.completedExercises}
            onCompleteExercise={handleCompleteExercise}
            onClearCustomPreset={() => setCustomSimPreset(null)}
          />
        )}

        {activeSection === 'evaluacion' && (
          <EvaluationsCenter
            initialQuizId={targetQuizId}
            progress={progress}
            totalLessons={totalLessons}
            totalExercises={PRACTICAL_EXERCISES.length}
            onSaveQuizAttempt={handleSaveQuizAttempt}
            onUpdateStudentName={handleUpdateStudentName}
            onResetProgress={handleResetProgress}
            onOpenExercise={handleOpenExercise}
          />
        )}
      </main>

      <footer className="no-print bg-white border-t border-slate-200 py-6">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            <span className="font-semibold text-slate-800">AulaWord</span> · Academia Interactiva
            de Microsoft Word
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => navigateTo('curso')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Temario
            </button>
            <button
              type="button"
              onClick={() => navigateTo('interfaz')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Partes y Menús
            </button>
            <button
              type="button"
              onClick={() => navigateTo('documentos')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Documentos
            </button>
            <button
              type="button"
              onClick={() => navigateTo('atajos')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Comandos Rápidos
            </button>
            <button
              type="button"
              onClick={() => navigateTo('practica')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Simulador
            </button>
            <button
              type="button"
              onClick={() => navigateTo('evaluacion')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Evaluaciones
            </button>
            <PWAInstallButton variant="compact" />
          </div>
        </div>
      </footer>

      <OfflineIndicator />
    </div>
  );
}
