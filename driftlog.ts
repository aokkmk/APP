export type Difficulty = 'comfort' | 'adventure';
export type Plan = 'free' | 'monthly' | 'yearly';
export type TaskCategory = 'food' | 'people' | 'culture' | 'detour' | 'night' | 'observe' | 'special';
export type TaskStatus = 'pending' | 'completed';
export type TripStatus = 'active' | 'completed';

export interface Coordinate {
  latitude: number;
  longitude: number;
}

export interface HiddenSpot {
  id: string;
  name: string;
  vibe: string;
  description: string;
  coordinate: Coordinate;
  unlockRule: string;
}

export interface TaskTemplate {
  id: string;
  category: TaskCategory;
  comfortTitle: string;
  adventureTitle: string;
  description: string;
  clue: string;
  journalPrompt: string;
  estimatedMinutes: number;
  rewardBadgeId?: string;
}

export interface City {
  id: string;
  name: string;
  region: string;
  hero: string;
  accent: string;
  center: Coordinate;
  hiddenSpots: HiddenSpot[];
  specialTemplates: TaskTemplate[];
}

export interface Task {
  id: string;
  templateId: string;
  category: TaskCategory;
  title: string;
  description: string;
  clue: string;
  journalPrompt: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  hiddenSpotId: string;
  rewardBadgeId?: string;
  status: TaskStatus;
  createdAt: string;
  completedAt?: string;
  photoUri?: string;
  note?: string;
}

export interface Trip {
  id: string;
  cityId: string;
  difficulty: Difficulty;
  planAtCreation: Plan;
  status: TripStatus;
  startedAt: string;
  endedAt?: string;
  tasks: Task[];
  unlockedSpotIds: string[];
  badgeIds: string[];
  coverPhotoUri?: string;
}

export interface AppState {
  plan: Plan;
  currentCityId?: string;
  activeTripId?: string;
  trips: Trip[];
  exportCount: number;
  hasHydrated: boolean;
}

export interface BadgeDefinition {
  id: string;
  name: string;
  emoji: string;
  description: string;
}
