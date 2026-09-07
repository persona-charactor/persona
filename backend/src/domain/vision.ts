/**
 * Personal Vision & Principles Domain Model
 */

export interface VisionTimeHorizons {
  nearTerm?: string;
  longTerm?: string;
}

export interface Vision {
  id: string;
  accountId: string;
  statement: string;
  principles: string[];
  lifeAreas: string[];
  timeHorizons: VisionTimeHorizons;
  createdAt: string;
  updatedAt: string;
}

export interface CreateVisionInput {
  statement: string;
  principles?: string[];
  lifeAreas?: string[];
  timeHorizons?: VisionTimeHorizons;
}

export interface UpdateVisionInput {
  statement?: string;
  principles?: string[];
  lifeAreas?: string[];
  timeHorizons?: VisionTimeHorizons;
}
