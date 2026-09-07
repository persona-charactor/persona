/**
 * Personal Reflection Domain Model
 */

export type ReflectionPeriod = 'daily' | 'weekly' | 'monthly';

export interface Reflection {
  id: string;
  accountId: string;
  period: ReflectionPeriod;
  periodKey: string; // e.g. '2026-W36', '2026-09'
  wins: string[];
  challenges: string[];
  learnings: string[];
  nextFocus: string[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateReflectionInput {
  period: ReflectionPeriod;
  periodKey: string;
  wins?: string[];
  challenges?: string[];
  learnings?: string[];
  nextFocus?: string[];
  notes?: string;
}
