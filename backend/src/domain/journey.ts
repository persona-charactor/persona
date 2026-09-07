/**
 * Personal Journey & Timeline Domain Model
 */

export type JourneyItemType =
  | 'goal_started'
  | 'goal_completed'
  | 'milestone_completed'
  | 'habit_milestone'
  | 'mission_highlight'
  | 'rank_up'
  | 'reflection'
  | 'major_insight';

export interface JourneyItem {
  id: string;
  date: string;
  type: JourneyItemType;
  title: string;
  subtitle?: string;
  description?: string;
  category?: string;
  badge?: string;
  metadata?: Record<string, any>;
}

export interface JourneyTimeframe {
  label: string;
  key: string;
  items: JourneyItem[];
}

export interface JourneyTimeline {
  timeframes: JourneyTimeframe[];
  totalHighlights: number;
}
