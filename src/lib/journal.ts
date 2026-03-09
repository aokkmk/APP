import { Platform } from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system/legacy';
import { BADGES } from '@/src/data/badges';
import { City, Trip } from '@/src/types/driftlog';
import { formatDay } from '@/src/lib/utils';

const imageToDataUrl = async (uri?: string) => {
  if (!uri) return null;
  if (uri.startsWith('data:') || uri.startsWith('http')) return uri;

  try {
    const base64 = await FileSystem.readAsStringAsync(uri, {
      encoding: FileSystem.EncodingType.Base64
    });

    return `data:image/jpeg;base64,${base64}`;
  } catch {
    return null;
  }
};

const buildTaskBlock = async (trip: Trip) => {
  const blocks = await Promise.all(
    trip.tasks.map(async (task, index) => {
      const photo = await imageToDataUrl(task.photoUri);
      return `
        <section class="task-card">
          <div class="task-index">任务 ${index + 1}</div>
          <h3>${task.title}</h3>
          <p class="meta">${task.status === 'completed' ? '已完成' : '未完成'} · ${task.estimatedMinutes} 分钟</p>
          <p>${task.description}</p>
          <p><strong>线索：</strong>${task.clue}</p>
          ${photo ? `<img src="${photo}" alt="任务照片" />` : ''}
          <div class="note-box">
            <div class="note-title">漂流日记</div>
            <p>${task.note ? task.note.replace(/\n/g, '<br/>') : '这条任务还没有留下文字记录。'}</p>
          </div>
        </section>
      `;
    })
  );

  return blocks.join('');
};

export const buildTripJournalHtml = async (trip: Trip, city: City) => {
  const taskHtml = await buildTaskBlock(trip);
  const badgeNames = trip.badgeIds.map((badgeId) => BADGES[badgeId]?.name).filter(Boolean).join(' · ');

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <style>
          @page { margin: 24px; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Helvetica Neue', sans-serif;
            color: #0f172a;
            padding: 8px;
          }
          .hero {
            background: linear-gradient(135deg, ${city.accent}, #111827);
            color: white;
            padding: 28px;
            border-radius: 24px;
          }
          .hero h1 { margin: 0 0 12px; font-size: 28px; }
          .hero p { margin: 6px 0; line-height: 1.6; }
          .grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 12px;
            margin: 18px 0 24px;
          }
          .metric {
            border: 1px solid #e2e8f0;
            border-radius: 16px;
            padding: 14px;
          }
          .metric-label { color: #64748b; font-size: 12px; }
          .metric-value { font-size: 20px; font-weight: 700; margin-top: 4px; }
          .section-title { font-size: 18px; margin: 24px 0 12px; }
          .task-card {
            border: 1px solid #e2e8f0;
            border-radius: 18px;
            padding: 18px;
            margin-bottom: 16px;
            break-inside: avoid;
          }
          .task-card img {
            width: 100%;
            max-height: 240px;
            object-fit: cover;
            border-radius: 16px;
            margin: 12px 0;
          }
          .task-index {
            display: inline-block;
            padding: 4px 8px;
            background: #f1f5f9;
            color: #475569;
            border-radius: 999px;
            font-size: 12px;
          }
          .meta {
            color: #64748b;
            font-size: 13px;
          }
          .note-box {
            background: #f8fafc;
            border-radius: 14px;
            padding: 12px 14px;
          }
          .note-title { font-weight: 700; margin-bottom: 8px; }
        </style>
      </head>
      <body>
        <div class="hero">
          <h1>${city.name} · 漂流日记</h1>
          <p>${city.hero}</p>
          <p>出发日期：${formatDay(trip.startedAt)}</p>
          <p>结束日期：${formatDay(trip.endedAt ?? trip.startedAt)}</p>
          <p>已解锁徽章：${badgeNames || '暂无'}</p>
        </div>
        <div class="grid">
          <div class="metric"><div class="metric-label">任务数量</div><div class="metric-value">${trip.tasks.length}</div></div>
          <div class="metric"><div class="metric-label">解锁地点</div><div class="metric-value">${trip.unlockedSpotIds.length}</div></div>
          <div class="metric"><div class="metric-label">写下字数</div><div class="metric-value">${trip.tasks.reduce((sum, task) => sum + (task.note?.length ?? 0), 0)}</div></div>
        </div>
        <h2 class="section-title">今日完成的漂流任务</h2>
        ${taskHtml}
      </body>
    </html>
  `;
};

export const exportTripJournal = async (trip: Trip, city: City) => {
  const html = await buildTripJournalHtml(trip, city);

  if (Platform.OS === 'web') {
    await Print.printAsync({ html });
    return { uri: 'web-print', shared: false };
  }

  const result = await Print.printToFileAsync({ html });
  const canShare = await Sharing.isAvailableAsync();

  if (canShare) {
    await Sharing.shareAsync(result.uri, {
      mimeType: 'application/pdf',
      dialogTitle: `${city.name} 漂流日记`
    });
    return { uri: result.uri, shared: true };
  }

  return { uri: result.uri, shared: false };
};
