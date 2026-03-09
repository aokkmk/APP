import { getCityTemplates } from '@/src/data/cities';
import { City, Difficulty, Plan, Task } from '@/src/types/driftlog';
import { createId, planTaskCount, shuffle } from '@/src/lib/utils';

export const generateTasksForCity = (city: City, difficulty: Difficulty, plan: Plan): Task[] => {
  const templates = shuffle(getCityTemplates(city));
  const count = Math.min(planTaskCount(plan), templates.length);
  const hiddenSpots = shuffle(city.hiddenSpots);
  const createdAt = new Date().toISOString();

  return templates.slice(0, count).map((template, index) => ({
    id: createId('task'),
    templateId: template.id,
    category: template.category,
    title: difficulty === 'comfort' ? template.comfortTitle : template.adventureTitle,
    description: template.description,
    clue: template.clue,
    journalPrompt: template.journalPrompt,
    difficulty,
    estimatedMinutes: template.estimatedMinutes,
    hiddenSpotId: hiddenSpots[index % hiddenSpots.length].id,
    rewardBadgeId: template.rewardBadgeId,
    status: 'pending',
    createdAt
  }));
};
