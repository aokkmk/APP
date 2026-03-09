import { Difficulty, Plan, Task, Trip } from '@/src/types/driftlog';

export const createId = (prefix: string) => `${prefix}_${Math.random().toString(36).slice(2, 10)}`;

export const shuffle = <T,>(items: T[]): T[] => {
  const clone = [...items];
  for (let index = clone.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [clone[index], clone[swapIndex]] = [clone[swapIndex], clone[index]];
  }
  return clone;
};

export const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export const planTaskCount = (plan: Plan) => {
  if (plan === 'free') return 3;
  return 5 + Math.floor(Math.random() * 4);
};

export const formatDate = (input?: string) => {
  if (!input) return '';
  const date = new Date(input);
  return new Intl.DateTimeFormat('zh-CN', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
};

export const formatDay = (input?: string) => {
  if (!input) return '';
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date(input));
};

export const difficultyLabel = (difficulty: Difficulty) => (difficulty === 'comfort' ? '舒适模式' : '冒险模式');

export const tripCompletionRatio = (trip?: Trip) => {
  if (!trip || trip.tasks.length === 0) return 0;
  const completed = trip.tasks.filter((task) => task.status === 'completed').length;
  return completed / trip.tasks.length;
};

export const completedTaskCount = (trip?: Trip) => trip?.tasks.filter((task) => task.status === 'completed').length ?? 0;

export const totalWords = (trip?: Trip) =>
  trip?.tasks.reduce((total, task) => total + (task.note?.trim().length ?? 0), 0) ?? 0;

export const getTripStats = (trip?: Trip) => ({
  completed: completedTaskCount(trip),
  total: trip?.tasks.length ?? 0,
  words: totalWords(trip)
});

export const isTripFullyCompleted = (trip?: Trip) => !!trip && trip.tasks.every((task) => task.status === 'completed');

export const getRewardBadgesForTrip = (trip: Trip) => {
  const badges = new Set<string>(trip.badgeIds);
  const completedTasks = trip.tasks.filter((task) => task.status === 'completed');
  const foodTasks = completedTasks.filter((task) => task.category === 'food').length;

  if (completedTasks.length >= 1) badges.add('first_drift');
  if (trip.unlockedSpotIds.length >= 3) badges.add('hidden_finder');
  if (totalWords(trip) >= 500) badges.add('story_keeper');
  if (isTripFullyCompleted(trip)) badges.add('city_cracker');
  if (foodTasks >= 2) badges.add('taste_hunter');

  completedTasks.forEach((task) => {
    if (task.rewardBadgeId) badges.add(task.rewardBadgeId);
  });

  return [...badges];
};

export const getTaskStatusText = (task: Task) => (task.status === 'completed' ? '已打卡' : '待完成');

export const getPlanLabel = (plan: Plan) => {
  if (plan === 'free') return '免费版';
  if (plan === 'monthly') return '探险家月订阅';
  return '年度漂流者';
};
