export interface Equipment {
  id: string;
  name: string;
  service: 'Army' | 'Navy' | 'Air Force';
  category: string;
  description: string;
  specifications: Array<{ label: string; value: string }>;
  origin: string;
  image_url: string;
}

export interface DocumentRecord {
  id: string;
  name: string;
  wordCount: number;
  uploadedAt: string;
}

export interface QuizQuestion {
  questionText: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
}

export interface Quiz {
  quizTitle: string;
  questions: QuizQuestion[];
}

export interface QuizHistoryRecord {
  id: string;
  title: string;
  score: number;
  total: number;
  date: string;
}

export interface ServiceCount {
  service: string;
  count: number;
}

export interface DashboardStats {
  equipmentCount: number;
  documentsCount: number;
  quizCount: number;
  averageScorePercent: number;
  equipmentByService: ServiceCount[];
  recentQuizzes: QuizHistoryRecord[];
}
