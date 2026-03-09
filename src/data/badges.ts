import { BadgeDefinition } from '@/src/types/driftlog';

export const BADGES: Record<string, BadgeDefinition> = {
  first_drift: {
    id: 'first_drift',
    name: '初次漂流',
    emoji: '🧭',
    description: '完成了第一条漂流任务。'
  },
  hidden_finder: {
    id: 'hidden_finder',
    name: '隐藏解锁者',
    emoji: '🗺️',
    description: '在同一段旅程中解锁了 3 个隐藏地点。'
  },
  story_keeper: {
    id: 'story_keeper',
    name: '故事收纳师',
    emoji: '📓',
    description: '在一次漂流中累计写下 500 字以上的旅途感想。'
  },
  city_cracker: {
    id: 'city_cracker',
    name: '城市破译者',
    emoji: '🔓',
    description: '完成当前漂流中的全部任务。'
  },
  taste_hunter: {
    id: 'taste_hunter',
    name: '味觉猎人',
    emoji: '🍜',
    description: '完成两条与本地食物有关的漂流任务。'
  },
  people_watcher: {
    id: 'people_watcher',
    name: '人间观察员',
    emoji: '👀',
    description: '完成与城市日常、陌生人和公共空间相关的探索。'
  },
  night_bloom: {
    id: 'night_bloom',
    name: '夜色收藏家',
    emoji: '🌙',
    description: '完成夜间任务，记录城市在天黑后的另一面。'
  },
  slow_life: {
    id: 'slow_life',
    name: '慢生活潜水员',
    emoji: '🍵',
    description: '找到城市中最适合停下来发呆的一刻。'
  },
  local_listener: {
    id: 'local_listener',
    name: '本地暗号接收器',
    emoji: '🎧',
    description: '听从城市里的声音、气味和偶遇做出路线选择。'
  },
  share_ready: {
    id: 'share_ready',
    name: '日记成书',
    emoji: '🖨️',
    description: '成功导出了一本属于自己的漂流日记。'
  }
};

export const BADGE_ORDER = Object.keys(BADGES);
