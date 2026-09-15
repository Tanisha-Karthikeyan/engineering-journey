import { extensionStorage } from "@/storage/extension-storage";
import type { StoredSubmission } from "@/types";
import { createLogger } from "@/utils/logger";

const logger = createLogger("SyncService");

const DEFAULT_API_ENDPOINT = "http://localhost:3000/api/submissions";

export class SyncService {
  private apiEndpoint: string;

  constructor(apiEndpoint = DEFAULT_API_ENDPOINT) {
    this.apiEndpoint = apiEndpoint;
  }

  /**
   * Sync all pending submissions (syncStatus === "local" || syncStatus === "failed")
   */
  async syncSubmissions(): Promise<{
    syncedCount: number;
    failedCount: number;
  }> {
    logger.log("Starting submission sync cycle");

    try {
      const submissions = await extensionStorage.getSubmissions();
      const pendingSubmissions = submissions.filter(
        (s) => s.syncStatus === "local" || s.syncStatus === "failed",
      );

      if (pendingSubmissions.length === 0) {
        logger.log("No pending submissions to sync");
        const remaining = await extensionStorage.getSubmissions();
        const hasFailed = remaining.some((s) => s.syncStatus === "failed");
        await extensionStorage.setSyncStatus(hasFailed ? "failed" : "synced");
        return { syncedCount: 0, failedCount: 0 };
      }

      await extensionStorage.setSyncStatus("syncing");

      let syncedCount = 0;
      let failedCount = 0;

      for (const submission of pendingSubmissions) {
        const success = await this.syncSingleSubmission(submission);
        if (success) {
          syncedCount++;
        } else {
          failedCount++;
        }
      }

      const allSubmissions = await extensionStorage.getSubmissions();
      const hasFailed = allSubmissions.some((s) => s.syncStatus === "failed");
      const finalStatus = hasFailed ? "failed" : "synced";
      await extensionStorage.setSyncStatus(finalStatus);

      logger.log("Sync cycle completed", {
        syncedCount,
        failedCount,
        finalStatus,
      });
      return { syncedCount, failedCount };
    } catch (error) {
      logger.error("Sync cycle failed", error);
      await extensionStorage.setSyncStatus("failed");
      throw error;
    }
  }

  /**
   * Sync a single submission to the web backend
   */
  async syncSingleSubmission(submission: StoredSubmission): Promise<boolean> {
    const attemptTime = Date.now();
    logger.log("Syncing submission", submission.id);

    try {
      // Mark as syncing before network request
      await extensionStorage.updateSubmission(submission.id, {
        syncStatus: "syncing",
        lastSyncAttempt: attemptTime,
      });

      const payload = {
        id: submission.id,
        title: submission.title,
        platform: submission.platform,
        url: submission.url,
        status: submission.status,
        language: submission.language,
        sourceCode: submission.sourceCode,
        detectedAt: submission.detectedAt,
      };

      const response = await fetch(this.apiEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        let errorMessage = `HTTP ${response.status} ${response.statusText}`;
        try {
          const errorJson = await response.json();
          if (errorJson.error) {
            errorMessage = errorJson.error;
          }
        } catch {
          // ignore JSON parse errors
        }
        throw new Error(errorMessage);
      }

      // Mark as synced on HTTP 200/201
      await extensionStorage.updateSubmission(submission.id, {
        syncStatus: "synced",
        syncError: undefined,
      });

      logger.log("Submission synced successfully", submission.id);
      return true;
    } catch (error) {
      const errorMessage = (error as Error).message || "Sync failed";
      logger.error("Failed to sync submission", {
        id: submission.id,
        error: errorMessage,
      });

      await extensionStorage.updateSubmission(submission.id, {
        syncStatus: "failed",
        syncError: errorMessage,
      });

      return false;
    }
  }
}

export const syncService = new SyncService();
