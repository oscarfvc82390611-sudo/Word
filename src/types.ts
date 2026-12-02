export type MainSection =
  | 'curso'
  | 'interfaz'
  | 'documentos'
  | 'atajos'
  | 'practica'
  | 'evaluacion';

export interface LessonStep {
  title: string;
  instruction: string;
  wordPath?: string;
  shortcut?: string;
  tip?: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  number: string;
  title: string;
  duration: string;
  summary: string;
  objective: string;
  steps: LessonStep[];
  commonMistake: string;
  proTip: string;
  relatedExerciseId?: string;
  relatedQuizId?: string;
}

export interface CourseModule {
  id: string;
  number: string;
  title: string;
  level: 'Básico' | 'Intermedio' | 'Avanzado';
  description: string;
  lessons: Lesson[];
  quizId: string;
}

export interface WindowHotspot {
  id: string;
  number: number;
  name: string;
  zone: string;
  description: string;
  howToUse: string;
  shortcut?: string;
}

export interface RibbonTool {
  id: string;
  name: string;
  group: string;
  description: string;
  steps: string[];
  shortcut?: string;
  example: string;
}

export interface RibbonTabInfo {
  id: string;
  label: string;
  purpose: string;
  whenToUse: string;
  tools: RibbonTool[];
}

export type ShortcutCategory =
  | 'Archivo'
  | 'Edición'
  | 'Formato de texto'
  | 'Párrafo y alineación'
  | 'Navegación y saltos'
  | 'Revisión y estilos';

export interface WordShortcut {
  id: string;
  keysEs: string[];
  keysEn?: string[];
  action: string;
  category: ShortcutCategory;
  description: string;
  exampleBefore: string;
  exampleAction: string;
  exampleAfter: string;
  demoEffect:
    | 'bold'
    | 'italic'
    | 'underline'
    | 'center'
    | 'justify'
    | 'right'
    | 'left'
    | 'uppercase'
    | 'bullets'
    | 'spacing15'
    | 'spacing2'
    | 'selectAll'
    | 'pageBreak'
    | 'findReplace'
    | 'save'
    | 'copyPaste'
    | 'undo'
    | 'clearFormat'
    | 'heading'
    | 'print'
    | 'newDoc'
    | 'fontLarger'
    | 'fontSmaller'
    | 'indent'
    | 'subscript'
    | 'superscript'
    | 'spellcheck';
}

export type PaperSize = 'carta' | 'oficio' | 'a4';
export type PageOrientation = 'vertical' | 'horizontal';
export type MarginPreset = 'normal' | 'estrecho' | 'moderado' | 'apa';
export type TextAlign = 'left' | 'center' | 'right' | 'justify';
export type ListStyleType = 'none' | 'disc' | 'square' | 'check' | 'decimal' | 'multilevel';
export type WatermarkType = 'none' | 'text' | 'image';
export type PageNumberPosition = 'none' | 'top-right' | 'bottom-center' | 'bottom-right';
export type PageNumberFormat = 'arabic' | 'roman';
export type BorderStyleType = 'none' | 'simple' | 'double' | 'institutional';
export type TablePresetKind = 'cronograma' | 'cotizacion' | 'inventario';
export type TableVisualStyle = 'simple' | 'corporativo' | 'elegante';

export interface WordSimState {
  title: string;
  subtitle: string;
  bodyParagraphs: string[];
  listItems: string[];
  paperSize: PaperSize;
  orientation: PageOrientation;
  margins: MarginPreset;
  columns: 1 | 2 | 3;
  columnDivider: boolean;
  dropCap: boolean;
  fontFamily: 'Calibri' | 'Arial' | 'Times New Roman' | 'Georgia';
  fontSize: number;
  boldTitle: boolean;
  boldBody: boolean;
  italicSubtitle: boolean;
  underlineTitle: boolean;
  textAlign: TextAlign;
  titleAlign: TextAlign;
  lineSpacing: 1 | 1.15 | 1.5 | 2;
  listStyle: ListStyleType;
  headerEnabled: boolean;
  headerText: string;
  footerEnabled: boolean;
  footerText: string;
  differentFirstPage: boolean;
  pageNumberPos: PageNumberPosition;
  pageNumberFormat: PageNumberFormat;
  watermarkType: WatermarkType;
  watermarkText: string;
  bgPhotoEnabled?: boolean;
  bgPhotoOpacity?: number;
  photoTextOverlay?: boolean;
  photoTextOverlayTitle?: string;
  photoTextOverlayBody?: string;
  pageColor: string;
  pageBorder: BorderStyleType;
  showSamplePhoto: boolean;
  showSampleTable: boolean;
  tableKind?: TablePresetKind;
  tableStyle?: TableVisualStyle;
  tableBandedRows?: boolean;
  tableMergedHeader?: boolean;
  tableRightAlignNumbers?: boolean;
  tableShowTotals?: boolean;
  tableRepeatHeader?: boolean;
  tableExtraRows?: number;
  tableSorted?: 'none' | 'alpha' | 'value';
  currentPagePreview: 1 | 2;
}

export interface ExerciseCriterion {
  id: string;
  label: string;
  hint: string;
  check: (state: WordSimState) => boolean;
}

export interface PracticalExercise {
  id: string;
  number: string;
  title: string;
  moduleRef: string;
  difficulty: 'Básico' | 'Intermedio' | 'Avanzado';
  isCapstoneProject?: boolean;
  description: string;
  scenario: string;
  initialState: WordSimState;
  criteria: ExerciseCriterion[];
}

export interface DocumentBlueprint {
  id: string;
  title: string;
  category: string;
  paperSpec: string;
  marginsSpec: string;
  fontSpec: string;
  spacingSpec: string;
  summary: string;
  parts: { name: string; detail: string }[];
  steps: string[];
  simPreset: WordSimState;
}

export interface QuizQuestion {
  id: string;
  question: string;
  context?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizModule {
  id: string;
  title: string;
  subtitle: string;
  isFinalExam?: boolean;
  passingScore: number;
  questions: QuizQuestion[];
}

export interface QuizAttempt {
  quizId: string;
  scorePercent: number;
  correctCount: number;
  totalCount: number;
  passed: boolean;
  completedAt: string;
}

export interface LearnerProgress {
  studentName: string;
  completedLessons: string[];
  completedExercises: string[];
  masteredShortcuts: string[];
  quizAttempts: Record<string, QuizAttempt>;
}
