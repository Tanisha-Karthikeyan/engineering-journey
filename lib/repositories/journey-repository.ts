import type { Journey } from "@/lib/types";

export interface JourneyRepository {
  getAll(): Promise<Journey[]>;
  getById(id: string): Promise<Journey | null>;
}
