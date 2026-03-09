import { useMemo, useState } from 'react';
import { Alert, Image, StyleSheet, Text, View } from 'react-native';
import { EmptyState } from '@/src/components/EmptyState';
import { PrimaryButton } from '@/src/components/PrimaryButton';
import { Screen } from '@/src/components/Screen';
import { SectionCard } from '@/src/components/SectionCard';
import { BadgePill } from '@/src/components/BadgePill';
import { getCityById } from '@/src/data/cities';
import { useDriftLog } from '@/src/store/DriftLogContext';
import { formatDay, totalWords } from '@/src/lib/utils';

export default function JournalScreen() {
  const { state, activeTrip, finishTrip, exportTrip } = useDriftLog();
  const [exportingTripId, setExportingTripId] = useState<string | null>(null);
  const completedTrips = useMemo(
    () => state.trips.filter((trip) => trip.status === 'completed'),
    [state.trips]
  );

  const handleExport = async (tripId: string) => {
    try {
      setExportingTripId(tripId);
      const result = await exportTrip(tripId);
      if (result) {
        Alert.alert('导出完成', result.shared ? 'PDF 已拉起系统分享。' : `文件已生成：${result.uri}`);
      }
    } catch (error) {
      Alert.alert('导出失败', '请稍后重试，或在真机环境中再次尝试。');
    } finally {
      setExportingTripId(null);
    }
  };

  return (
    <Screen>
      {activeTrip ? (
        <SectionCard title="当前漂流还在进行中" subtitle="完成后即可一键导出图文 PDF 日记。">
          <Text style={styles.bodyText}>
            你还在 {getCityById(activeTrip.cityId)?.name} 漂流，当前已完成 {activeTrip.tasks.filter((task) => task.status === 'completed').length}/
            {activeTrip.tasks.length} 条任务。
          </Text>
          <View style={styles.row}>
            <PrimaryButton title="结束这次漂流" onPress={() => finishTrip(activeTrip.id)} style={styles.flexOne} />
          </View>
        </SectionCard>
      ) : null}

      <SectionCard title="我的漂流日记" subtitle="旅行结束后，漂流任务、照片和文字会自动整合成一本完整的个人日记。">
        {completedTrips.length === 0 ? (
          <EmptyState
            emoji="📓"
            title="你还没有导出的日记"
            description="先完成一次漂流，回来这里就能把整段旅程整理成一本图文 PDF。"
          />
        ) : null}

        {completedTrips.map((trip) => {
          const city = getCityById(trip.cityId);
          return (
            <View key={trip.id} style={styles.journalCard}>
              <View style={styles.journalHeader}>
                <View style={styles.journalMeta}>
                  <Text style={styles.journalTitle}>{city?.name ?? '未知城市'} · 漂流日记</Text>
                  <Text style={styles.journalSubtitle}>
                    {formatDay(trip.startedAt)} · {trip.tasks.length} 条任务 · {totalWords(trip)} 字
                  </Text>
                </View>
                <PrimaryButton
                  title="导出 PDF"
                  onPress={() => handleExport(trip.id)}
                  loading={exportingTripId === trip.id}
                />
              </View>

              {trip.coverPhotoUri ? <Image source={{ uri: trip.coverPhotoUri }} style={styles.cover} /> : null}

              <View style={styles.badgeWrap}>
                {trip.badgeIds.map((badgeId) => (
                  <BadgePill key={badgeId} badgeId={badgeId} />
                ))}
              </View>
            </View>
          );
        })}
      </SectionCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  bodyText: {
    color: '#CBD5E1',
    lineHeight: 22
  },
  row: {
    flexDirection: 'row',
    gap: 12
  },
  flexOne: {
    flex: 1
  },
  journalCard: {
    backgroundColor: '#0B1220',
    borderRadius: 22,
    padding: 16,
    gap: 14,
    borderWidth: 1,
    borderColor: '#1E293B'
  },
  journalHeader: {
    gap: 12
  },
  journalMeta: {
    gap: 4
  },
  journalTitle: {
    color: '#F8FAFC',
    fontSize: 18,
    fontWeight: '800'
  },
  journalSubtitle: {
    color: '#94A3B8',
    fontSize: 13
  },
  cover: {
    width: '100%',
    height: 180,
    borderRadius: 18,
    backgroundColor: '#0F172A'
  },
  badgeWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  }
});
