import type { ConfidenceLevel } from "./submission";
import type { ProblemDifficulty } from "./problem";

export interface TopicMastery {
  topic: string;
  totalProblems: number;
  solvedProblems: number;
  /**
   * Project-defined mastery score (0-100) based on completion and confidence weights.
   * Not a scientific cognitive retention measure.
   */
  masteryScore: number;
  confidenceBreakdown: {
    low: number;
    medium: number;
    high: number;
    unreviewed: number;
  };
  isWeak: boolean;
  lowConfidenceCount: number;
  overdueCount: number;
}

export interface WeakTopicSummary {
  topic: string;
  lowConfidenceCount: number;
  overdueCount: number;
  totalProblems: number;
}

export interface RevisionQueueItem {
  problemId: string;
  problemTitle: string;
  platform: string;
  difficulty: ProblemDifficulty;
  topic: string;
  confidenceLevel?: ConfidenceLevel;
  nextReviewDate: number;
  isOverdue: boolean;
  reviewCount: number;
}

export interface DailyActivity {
  date: string; // YYYY-MM-DD (local calendar)
  submissionCount: number;
  reviewCount: number;
  totalCount: number;
}

export interface LearningAnalytics {
  overview: {
    totalProblems: number;
    solvedProblems: number;
    inProgressProblems: number;
    /**
     * Overall project-defined mastery score (0-100).
     */
    overallMasteryScore: number;
  };
  revisions: {
    overdueCount: number;
    scheduledCount: number;
    completedCount: number;
    notStartedCount: number;
    queue: RevisionQueueItem[]; // Scheduled and overdue items sorted by nextReviewDate ascending
  };
  topics: {
    mastery: TopicMastery[];
    weakTopics: WeakTopicSummary[];
  };
  activity: {
    currentStreak: number;
    longestStreak: number;
    lastActiveDate: string | null;
    recentDays: DailyActivity[]; // Last 14 days
  };
}

