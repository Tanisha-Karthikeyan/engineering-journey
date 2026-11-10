import { problemService } from "./problem-service";
import { submissionService } from "./submission-service";
import type {
  DailyActivity,
  LearningAnalytics,
  Problem,
  RevisionQueueItem,
  Submission,
  TopicMastery,
  WeakTopicSummary,
} from "@/lib/types";

function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseLocalDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function getLocalCalendarDate(date: Date, offsetDays: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + offsetDays);
}

function isValidTimestamp(val: unknown): val is number {
  return typeof val === "number" && !isNaN(val) && isFinite(val) && val > 0;
}

const ALL_PROBLEMS_FILTER = {
  search: "",
  difficulty: "All",
  platform: "All",
  status: "All",
};

class AnalyticsService {
  /**
   * Computes comprehensive learning analytics on-demand across problems and submissions.
   */
  async getLearningAnalytics(): Promise<LearningAnalytics> {
    const [problems, submissions] = await Promise.all([
      problemService.getProblems(ALL_PROBLEMS_FILTER),
      submissionService.getSubmissions(),
    ]);

    const now = Date.now();
    const nowDate = new Date(now);

    // 1. Group submissions strictly by normalized title AND normalized platform
    const submissionsByPlatformAndTitle = new Map<string, Submission[]>();

    for (const sub of submissions) {
      const normTitle = sub.title.trim().toLowerCase();
      const normPlatform = (sub.platform ?? "").trim().toLowerCase();
      const compositeKey = `${normTitle}::${normPlatform}`;

      const existing = submissionsByPlatformAndTitle.get(compositeKey) ?? [];
      existing.push(sub);
      submissionsByPlatformAndTitle.set(compositeKey, existing);
    }

    // 2. Resolve canonical latest submission per problem (strict title + platform match, no fallback)
    const canonicalSubmissions = new Map<string, Submission | null>();
    for (const problem of problems) {
      const normTitle = problem.title.trim().toLowerCase();
      const normPlatform = (problem.platform ?? "").trim().toLowerCase();
      const compositeKey = `${normTitle}::${normPlatform}`;

      const matches = submissionsByPlatformAndTitle.get(compositeKey) ?? [];
      const validMatches = matches.filter((s) => isValidTimestamp(s.detectedAt));

      if (validMatches.length === 0) {
        canonicalSubmissions.set(problem.id, null);
      } else {
        const latest = validMatches
          .slice()
          .sort((a, b) => b.detectedAt - a.detectedAt)[0];
        canonicalSubmissions.set(problem.id, latest);
      }
    }

    // 3. Process problems (counted exactly once) and aggregate topic metrics
    const totalProblems = problems.length;
    let solvedProblems = 0;
    let inProgressProblems = 0;
    let totalProblemWeights = 0;

    let overdueCount = 0;
    let scheduledCount = 0;
    let completedCount = 0;
    let notStartedCount = 0;
    const revisionQueue: RevisionQueueItem[] = [];

    const topicMap = new Map<
      string,
      {
        problems: Problem[];
        totalWeight: number;
        solvedCount: number;
        confidenceBreakdown: {
          low: number;
          medium: number;
          high: number;
          unreviewed: number;
        };
        lowConfidenceCount: number;
        overdueCount: number;
      }
    >();

    for (const problem of problems) {
      if (problem.completed) {
        solvedProblems += 1;
      } else {
        inProgressProblems += 1;
      }

      const canonical = canonicalSubmissions.get(problem.id);

      // Mastery weight calculation (project-defined score)
      let weight = 0;
      let confidenceKey: "low" | "medium" | "high" | "unreviewed" = "unreviewed";

      if (problem.completed) {
        if (!canonical || !canonical.confidenceLevel || (canonical.reviewCount ?? 0) === 0) {
          weight = 0.5; // Completed, unreviewed
          confidenceKey = "unreviewed";
        } else if (canonical.confidenceLevel === "Low") {
          weight = 0.6;
          confidenceKey = "low";
        } else if (canonical.confidenceLevel === "Medium") {
          weight = 0.8;
          confidenceKey = "medium";
        } else if (canonical.confidenceLevel === "High") {
          weight = 1.0;
          confidenceKey = "high";
        }
      }

      totalProblemWeights += weight;

      // Revision metrics calculation (single latest submission per problem)
      let isProblemOverdue = false;
      if (canonical) {
        if (canonical.revisionStatus === "Scheduled") {
          const nextReviewDate = canonical.nextReviewDate;
          if (isValidTimestamp(nextReviewDate)) {
            if (nextReviewDate <= now) {
              overdueCount += 1;
              isProblemOverdue = true;
              revisionQueue.push({
                problemId: problem.id,
                problemTitle: problem.title,
                platform: problem.platform,
                difficulty: problem.difficulty,
                topic: problem.topic,
                confidenceLevel: canonical.confidenceLevel,
                nextReviewDate,
                isOverdue: true,
                reviewCount: canonical.reviewCount ?? 0,
              });
            } else {
              scheduledCount += 1;
              revisionQueue.push({
                problemId: problem.id,
                problemTitle: problem.title,
                platform: problem.platform,
                difficulty: problem.difficulty,
                topic: problem.topic,
                confidenceLevel: canonical.confidenceLevel,
                nextReviewDate,
                isOverdue: false,
                reviewCount: canonical.reviewCount ?? 0,
              });
            }
          }
          // If Scheduled without valid nextReviewDate:
          // Do not count as overdue, do not count as scheduled, do not add to queue,
          // do not count as Not Started, do not flag as weak (isProblemOverdue stays false).
        } else if (canonical.revisionStatus === "Completed") {
          completedCount += 1;
        } else if (problem.completed) {
          notStartedCount += 1;
        }
      } else if (problem.completed) {
        notStartedCount += 1;
      }

      // Group by topic
      const topicEntry = topicMap.get(problem.topic) ?? {
        problems: [],
        totalWeight: 0,
        solvedCount: 0,
        confidenceBreakdown: { low: 0, medium: 0, high: 0, unreviewed: 0 },
        lowConfidenceCount: 0,
        overdueCount: 0,
      };

      topicEntry.problems.push(problem);
      topicEntry.totalWeight += weight;

      if (problem.completed) {
        topicEntry.solvedCount += 1;
        topicEntry.confidenceBreakdown[confidenceKey] += 1;
        if (confidenceKey === "low") {
          topicEntry.lowConfidenceCount += 1;
        }
      }

      if (isProblemOverdue) {
        topicEntry.overdueCount += 1;
      }

      topicMap.set(problem.topic, topicEntry);
    }

    // Sort revision queue by nextReviewDate ascending (overdue and imminent reviews first)
    revisionQueue.sort((a, b) => a.nextReviewDate - b.nextReviewDate);

    // Compute Topic Mastery and Weak Topics
    const topicMasteryList: TopicMastery[] = [];
    const weakTopicsList: WeakTopicSummary[] = [];

    for (const [topic, entry] of topicMap.entries()) {
      const topicTotal = entry.problems.length;
      const masteryScore =
        topicTotal > 0
          ? Math.round((entry.totalWeight / topicTotal) * 100)
          : 0;

      const isWeak = entry.lowConfidenceCount > 0 || entry.overdueCount > 0;

      topicMasteryList.push({
        topic,
        totalProblems: topicTotal,
        solvedProblems: entry.solvedCount,
        masteryScore,
        confidenceBreakdown: entry.confidenceBreakdown,
        isWeak,
        lowConfidenceCount: entry.lowConfidenceCount,
        overdueCount: entry.overdueCount,
      });

      if (isWeak) {
        weakTopicsList.push({
          topic,
          lowConfidenceCount: entry.lowConfidenceCount,
          overdueCount: entry.overdueCount,
          totalProblems: topicTotal,
        });
      }
    }

    // Sort topics by total problems descending
    topicMasteryList.sort((a, b) => b.totalProblems - a.totalProblems);

    // Sort weak topics by urgency (low confidence count + overdue count descending)
    weakTopicsList.sort(
      (a, b) =>
        b.lowConfidenceCount + b.overdueCount - (a.lowConfidenceCount + a.overdueCount),
    );

    const overallMasteryScore =
      totalProblems > 0
        ? Math.round((totalProblemWeights / totalProblems) * 100)
        : 0;

    // 4. Activity & Streaks using local calendar dates
    // Uses detectedAt for submission activity and lastReviewedAt for review activity.
    // Validates timestamps with isValidTimestamp.
    const dailyMap = new Map<
      string,
      { submissionCount: number; reviewCount: number }
    >();

    for (const sub of submissions) {
      if (isValidTimestamp(sub.detectedAt)) {
        const subDate = formatLocalDate(new Date(sub.detectedAt));
        const entry = dailyMap.get(subDate) ?? {
          submissionCount: 0,
          reviewCount: 0,
        };
        entry.submissionCount += 1;
        dailyMap.set(subDate, entry);
      }

      if (isValidTimestamp(sub.lastReviewedAt)) {
        const reviewDate = formatLocalDate(new Date(sub.lastReviewedAt));
        const entry = dailyMap.get(reviewDate) ?? {
          submissionCount: 0,
          reviewCount: 0,
        };
        entry.reviewCount += 1;
        dailyMap.set(reviewDate, entry);
      }
    }

    const activeDates = new Set<string>();
    for (const [date, entry] of dailyMap.entries()) {
      if (entry.submissionCount > 0 || entry.reviewCount > 0) {
        activeDates.add(date);
      }
    }

    // Streak calculation using local calendar arithmetic
    const todayStr = formatLocalDate(nowDate);
    const yesterdayStr = formatLocalDate(getLocalCalendarDate(nowDate, -1));

    let currentStreak = 0;
    if (activeDates.has(todayStr) || activeDates.has(yesterdayStr)) {
      let checkDate = activeDates.has(todayStr)
        ? parseLocalDate(todayStr)
        : parseLocalDate(yesterdayStr);

      while (true) {
        const dateStr = formatLocalDate(checkDate);
        if (activeDates.has(dateStr)) {
          currentStreak += 1;
          checkDate = getLocalCalendarDate(checkDate, -1);
        } else {
          break;
        }
      }
    }

    // Longest streak
    let longestStreak = 0;
    const sortedDates = Array.from(activeDates).sort();
    let tempStreak = 0;
    let prevDate: Date | null = null;

    for (const dateStr of sortedDates) {
      const currentDate = parseLocalDate(dateStr);
      if (!prevDate) {
        tempStreak = 1;
      } else {
        const dayAfterPrev = getLocalCalendarDate(prevDate, 1);
        if (formatLocalDate(dayAfterPrev) === dateStr) {
          tempStreak += 1;
        } else {
          tempStreak = 1;
        }
      }
      if (tempStreak > longestStreak) {
        longestStreak = tempStreak;
      }
      prevDate = currentDate;
    }

    // Recent 14 days activity history using local calendar arithmetic
    const recentDays: DailyActivity[] = [];
    for (let i = 13; i >= 0; i--) {
      const dayDate = getLocalCalendarDate(nowDate, -i);
      const dateStr = formatLocalDate(dayDate);
      const entry = dailyMap.get(dateStr) ?? {
        submissionCount: 0,
        reviewCount: 0,
      };
      recentDays.push({
        date: dateStr,
        submissionCount: entry.submissionCount,
        reviewCount: entry.reviewCount,
        totalCount: entry.submissionCount + entry.reviewCount,
      });
    }

    const lastActiveDate =
      sortedDates.length > 0 ? sortedDates[sortedDates.length - 1] : null;

    return {
      overview: {
        totalProblems,
        solvedProblems,
        inProgressProblems,
        overallMasteryScore,
      },
      revisions: {
        overdueCount,
        scheduledCount,
        completedCount,
        notStartedCount,
        queue: revisionQueue,
      },
      topics: {
        mastery: topicMasteryList,
        weakTopics: weakTopicsList,
      },
      activity: {
        currentStreak,
        longestStreak,
        lastActiveDate,
        recentDays,
      },
    };
  }
}

export const analyticsService = new AnalyticsService();
