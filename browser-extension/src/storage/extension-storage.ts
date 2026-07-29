import { STORAGE_KEYS, DEFAULT_SETTINGS } from "@/constants";
import type { StoredSubmission, ExtensionSettings } from "@/types";
import { createLogger } from "@/utils/logger";

const logger = createLogger("ExtensionStorage");

/**
 * Storage abstraction layer
 *
 * This layer abstracts chrome.storage.local and is designed to be swapped
 * with backend API calls in Phase 7 (Synchronization).
 *
 * Current implementation: uses chrome.storage.local
 * Future implementation: will call backend API
 */
export class ExtensionStorage {
  /**
   * Save a submission to storage
   */
  async saveSubmission(submission: StoredSubmission): Promise<void> {
    try {
      const submissions = await this.getSubmissions();
      submissions.unshift(submission);
      await chrome.storage.local.set({
        [STORAGE_KEYS.SUBMISSIONS]: submissions,
      });
      logger.log("Submission saved", submission.title);
    } catch (error) {
      logger.error("Failed to save submission", error);
      throw error;
    }
  }

  /**
   * Get all submissions from storage
   */
  async getSubmissions(): Promise<StoredSubmission[]> {
    try {
      const data = await chrome.storage.local.get(STORAGE_KEYS.SUBMISSIONS);
      return data[STORAGE_KEYS.SUBMISSIONS] || [];
    } catch (error) {
      logger.error("Failed to get submissions", error);
      return [];
    }
  }

  /**
   * Clear all submissions
   */
  async clearSubmissions(): Promise<void> {
    try {
      await chrome.storage.local.remove(STORAGE_KEYS.SUBMISSIONS);
      logger.log("All submissions cleared");
    } catch (error) {
      logger.error("Failed to clear submissions", error);
      throw error;
    }
  }

  /**
   * Get extension settings
   */
  async getSettings(): Promise<ExtensionSettings> {
    try {
      const data = await chrome.storage.local.get(STORAGE_KEYS.SETTINGS);
      return data[STORAGE_KEYS.SETTINGS] || DEFAULT_SETTINGS;
    } catch (error) {
      logger.error("Failed to get settings", error);
      return DEFAULT_SETTINGS;
    }
  }

  /**
   * Update extension settings
   */
  async updateSettings(settings: Partial<ExtensionSettings>): Promise<void> {
    try {
      const current = await this.getSettings();
      const updated = { ...current, ...settings };
      await chrome.storage.local.set({
        [STORAGE_KEYS.SETTINGS]: updated,
      });
      logger.log("Settings updated", updated);
    } catch (error) {
      logger.error("Failed to update settings", error);
      throw error;
    }
  }

  /**
   * Get sync status
   */
  async getSyncStatus(): Promise<"local" | "syncing" | "synced" | "failed"> {
    try {
      const data = await chrome.storage.local.get(STORAGE_KEYS.SYNC_STATUS);
      return data[STORAGE_KEYS.SYNC_STATUS] || "local";
    } catch (error) {
      logger.error("Failed to get sync status", error);
      return "local";
    }
  }

  /**
   * Set sync status
   */
  async setSyncStatus(
    status: "local" | "syncing" | "synced" | "failed",
  ): Promise<void> {
    try {
      await chrome.storage.local.set({
        [STORAGE_KEYS.SYNC_STATUS]: status,
      });
      logger.log("Sync status set to", status);
    } catch (error) {
      logger.error("Failed to set sync status", error);
      throw error;
    }
  }

  /**
   * Initialize storage with defaults if empty
   */
  async initialize(): Promise<void> {
    try {
      await this.getSubmissions();
      await this.getSettings();
      logger.log("Storage initialized");
    } catch (error) {
      logger.error("Failed to initialize storage", error);
    }
  }
}

export const extensionStorage = new ExtensionStorage();
