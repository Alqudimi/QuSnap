import { type CodeFile, type CustomizationSettings } from "@shared/schema";

// Storage interface for code visualization app
// Since this is a frontend-heavy app, we'll keep minimal server storage

export interface IStorage {
  // For this code visualization app, we don't need persistent storage
  // All processing happens on the frontend
  ping(): Promise<boolean>;
}

export class MemStorage implements IStorage {
  constructor() {
    // No persistent storage needed for this app
  }

  async ping(): Promise<boolean> {
    return true;
  }
}

export const storage = new MemStorage();
