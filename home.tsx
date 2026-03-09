import { useMemo, useState } from 'react';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '@/src/components/PrimaryButton';
import { Screen } from '@/src/components/Screen';
import { SectionCard } from '@/src/components/SectionCard';
import { StatChip } from '@/src/components/StatChip';
import { BadgePill } from '@/src/components/BadgePill';
import { CITY_CATALOG, getCityById } from '@/src/data/cities';
import { useDriftLog } from '@/src/store/DriftLogContext';
import { Difficulty } from '@/src/types/driftlog';
import { completedTaskCount, difficultyLabel, formatDay, getPlanLabel, totalWords } from '@/src/lib/utils';

export default function HomeScreen() {
  const { state, activeTrip, currentTripCityName, startTrip, setCurrentCity, detectCurrentCity } = useDriftLog();
  const [difficulty, setDifficulty] = useState<Difficulty>('comfort');
  const [locating, setLocating] = useState(false);
  const [starting, setStarting] = useState(false);

  const selectedCity = getCityById(state.currentCityId) ?? CITY_CATALOG[0];
  const completedTrips = useMemo(() => state.trips.filter((trip) => trip.status === 'completed'), [state.trips]);

  const handleLocate = async () => {
    setLocating(true);
    await detectCurrentCity();
    setLocating(false);
  };

  const handleStartTrip = async () => {
    if (!selectedCity) return;
    setStarting(true);
    const tripId = await startTrip(selectedCity.id, difficulty);
    setStarting(false);
    if (tripId) {
      router.push(`/trip/${tripId}`);
    }
  };

  return (
    <Screen>
      <SectionCard style={[styles.hero, { borderColor: selectedCity.accent + '55' }]}>
        <Text style={styles.kicker}>DriftLog · 陌生城市漂流日记</Text>
        <Text style={styles.heroTitle}>把陌生城市变成你的私人寻宝游戏</Text>
        <Text style={styles.heroBody}>{selectedCity.hero}</Text>
        <View style={styles.statsRow}>
          <StatChip label="当前计划" value={getPlanLabel(state.plan)} />
          <StatChip label="免费任务数" value={state.plan === 'free' ? '3 条' : '5-8 条'} />
          <StatChip label="已完成旅程" value={completedTrips.length} />
        </View>
      </SectionCard>

      {activeTrip ? (
        <SectionCard
          title={`正在漂流：${currentTripCityName ?? '当前城市'}`}
          subtitle={`已完成 ${completedTaskCount(activeTrip)}/${activeTrip.tasks.length} 条任务 · 已写下 ${totalWords(activeTrip)} 字`}
        >
          <View style={styles.badgeWrap}>
            {activeTrip.badgeIds.slice(0, 4).map((badgeId) => (
              <BadgePill key={badgeId} badgeId={badgeId} />
            ))}
          </View>
          <PrimaryButton title="继续当前漂流" onPress={() => router.push(`/trip/${activeTrip.id}`)} />
        </SectionCard>
      ) : null}

      <SectionCard title="第一步：选择你所在的城市" subtitle="可以手动选择，也可以让 App 帮你定位最近的支持城市。">
        <View style={styles.actionRow}>
          <PrimaryButton title={locating ? '定位中...' : '定位我的城市'} onPress={handleLocate} loading={locating} style={styles.flexOne} />
          <PrimaryButton
            title={`当前：${selectedCity.name}`}
            onPress={() => undefined}
            variant="ghost"
            style={styles.flexOne}
          />
        </View>
        <View style={styles.cityWrap}>
          {CITY_CATALOG.map((city) => {
            const selected = city.id === selectedCity.id;
            return (
              <Pressable
                key={city.id}
                onPress={() => setCurrentCity(city.id)}
                style={[styles.cityChip, selected ? styles.cityChipSelected : null]}
              >
                <Text style={styles.cityChipText}>{city.name}</Text>
                <Text style={styles.cityChipMeta}>{city.region}</Text>
              </Pressable>
            );
          })}
        </View>
      </SectionCard>

      <SectionCard title="第二步：选择今天的漂流难度" subtitle="舒适模式更柔和，冒险模式会更依赖随机性和临场判断。">
        <View style={styles.difficultyRow}>
          {(['comfort', 'adventure'] as Difficulty[]).map((item) => {
            const selected = item === difficulty;
            return (
              <Pressable
                key={item}
                onPress={() => setDifficulty(item)}
                style={[styles.modeCard, selected ? styles.modeCardSelected : null]}
              >
                <Text style={styles.modeTitle}>{difficultyLabel(item)}</Text>
                <Text style={styles.modeDesc}>
                  {item === 'comfort' ? '更容易开始，适合初次到达城市。' : '更随机、更在地，更像真正的漂流。'}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <PrimaryButton title="开始今日漂流" onPress={handleStartTrip} loading={starting} />
      </SectionCard>

      <SectionCard title="最近完成的旅程" subtitle="每次旅行结束后，DriftLog 都会帮你整理成一本可导出的漂流日记。">
        {completedTrips.length === 0 ? (
          <Text style={styles.emptyText}>你还没有完成任何一次漂流，先出发一次吧。</Text>
        ) : (
          completedTrips.slice(0, 3).map((trip) => {
            const city = getCityById(trip.cityId);
            return (
              <Pressable key={trip.id} onPress={() => router.push(`/trip/${trip.id}`)} style={styles.tripRow}>
                <View style={styles.tripRowLeft}>
                  <Text style={styles.tripTitle}>{city?.name ?? '未知城市'}</Text>
                  <Text style={styles.tripMeta}>{formatDay(trip.startedAt)}</Text>
                </View>
                <Text style={styles.tripMeta}>{trip.tasks.length} 条任务</Text>
              </Pressable>
            );
          })
        )}
      </SectionCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: '#111827',
    gap: 16
  },
  kicker: {
    color: '#F59E0B',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase'
  },
  heroTitle: {
    color: '#F8FAFC',
    fontSize: 30,
    fontWeight: '800',
    lineHeight: 40
  },
  heroBody: {
    color: '#CBD5E1',
    fontSize: 15,
    lineHeight: 24
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    flexWrap: 'wrap'
  },
  badgeWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12
  },
  flexOne: {
    flex: 1
  },
  cityWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10
  },
  cityChip: {
    minWidth: '30%',
    backgroundColor: '#0B1220',
    borderColor: '#1E293B',
    borderWidth: 1,
    borderRadius: 18,
    paddingVertical: 12,
    paddingHorizontal: 14,
    gap: 4
  },
  cityChipSelected: {
    borderColor: '#F59E0B',
    backgroundColor: '#1B2438'
  },
  cityChipText: {
    color: '#F8FAFC',
    fontWeight: '700'
  },
  cityChipMeta: {
    color: '#94A3B8',
    fontSize: 12
  },
  difficultyRow: {
    gap: 12
  },
  modeCard: {
    backgroundColor: '#0B1220',
    borderColor: '#1E293B',
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
    gap: 8
  },
  modeCardSelected: {
    borderColor: '#F59E0B',
    backgroundColor: '#1B2438'
  },
  modeTitle: {
    color: '#F8FAFC',
    fontWeight: '700',
    fontSize: 16
  },
  modeDesc: {
    color: '#CBD5E1',
    lineHeight: 22
  },
  emptyText: {
    color: '#94A3B8',
    lineHeight: 22
  },
  tripRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#0B1220',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#1E293B'
  },
  tripRowLeft: {
    gap: 4
  },
  tripTitle: {
    color: '#F8FAFC',
    fontWeight: '700',
    fontSize: 16
  },
  tripMeta: {
    color: '#94A3B8',
    fontSize: 12
  }
});
