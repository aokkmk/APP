import { useMemo, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { EmptyState } from '@/src/components/EmptyState';
import { Screen } from '@/src/components/Screen';
import { SectionCard } from '@/src/components/SectionCard';
import { getCityById } from '@/src/data/cities';
import { useDriftLog } from '@/src/store/DriftLogContext';
import { formatDay } from '@/src/lib/utils';

export default function MapScreen() {
  const { state, activeTrip } = useDriftLog();
  const recentTrips = useMemo(() => state.trips.slice(0, 5), [state.trips]);
  const [selectedTripId, setSelectedTripId] = useState(activeTrip?.id ?? recentTrips[0]?.id);

  const trip = state.trips.find((item) => item.id === selectedTripId) ?? activeTrip;
  const city = getCityById(trip?.cityId);

  if (!trip || !city) {
    return (
      <Screen>
        <EmptyState
          emoji="🗺️"
          title="还没有可显示的隐藏地图"
          description="先开始一段漂流、完成至少一条任务，隐藏地点就会逐步被解锁。"
        />
      </Screen>
    );
  }

  return (
    <Screen>
      <SectionCard title="城市隐藏地图" subtitle="完成任务后，地图会逐步亮起，只保留真正属于你的探索路径。">
        <View style={styles.tripSwitcher}>
          {recentTrips.map((item) => {
            const selected = item.id === trip.id;
            const itemCity = getCityById(item.cityId);
            return (
              <Pressable
                key={item.id}
                onPress={() => setSelectedTripId(item.id)}
                style={[styles.tripChip, selected ? styles.tripChipSelected : null]}
              >
                <Text style={styles.tripChipTitle}>{itemCity?.name ?? '未知城市'}</Text>
                <Text style={styles.tripChipMeta}>{formatDay(item.startedAt)}</Text>
              </Pressable>
            );
          })}
        </View>
      </SectionCard>

      <SectionCard title={`${city.name} · 已解锁 ${trip.unlockedSpotIds.length}/${city.hiddenSpots.length}`}>
        {Platform.OS === 'web' ? (
          <Text style={styles.webHint}>Web 端不稳定时，可在 iOS / Android 的 Expo Go 中查看完整地图标记效果。</Text>
        ) : null}
        <View style={styles.mapContainer}>
          <MapView
            key={trip.id}
            style={styles.map}
            initialRegion={{
              latitude: city.center.latitude,
              longitude: city.center.longitude,
              latitudeDelta: 0.08,
              longitudeDelta: 0.08
            }}
          >
            {city.hiddenSpots.map((spot) => {
              const unlocked = trip.unlockedSpotIds.includes(spot.id);
              return (
                <Marker
                  key={spot.id}
                  coordinate={spot.coordinate}
                  title={unlocked ? spot.name : '未解锁地点'}
                  description={unlocked ? spot.description : '继续完成漂流任务来解锁这里。'}
                  pinColor={unlocked ? city.accent : '#64748B'}
                />
              );
            })}
          </MapView>
        </View>
      </SectionCard>

      <SectionCard title="已解锁地点说明" subtitle="每个地点都不是景区坐标，而是你在这座城市里自己找到的入口。">
        {city.hiddenSpots.map((spot) => {
          const unlocked = trip.unlockedSpotIds.includes(spot.id);
          return (
            <View key={spot.id} style={styles.spotRow}>
              <View style={styles.spotHeader}>
                <Text style={styles.spotName}>{unlocked ? spot.name : '待解锁地点'}</Text>
                <Text style={styles.spotState}>{unlocked ? '已点亮' : '未点亮'}</Text>
              </View>
              <Text style={styles.spotBody}>{unlocked ? spot.description : spot.unlockRule}</Text>
            </View>
          );
        })}
      </SectionCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  tripSwitcher: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap'
  },
  tripChip: {
    backgroundColor: '#0B1220',
    borderRadius: 18,
    padding: 12,
    borderWidth: 1,
    borderColor: '#1E293B',
    minWidth: '46%'
  },
  tripChipSelected: {
    borderColor: '#F59E0B',
    backgroundColor: '#1B2438'
  },
  tripChipTitle: {
    color: '#F8FAFC',
    fontWeight: '700'
  },
  tripChipMeta: {
    color: '#94A3B8',
    marginTop: 4,
    fontSize: 12
  },
  mapContainer: {
    height: 360,
    borderRadius: 22,
    overflow: 'hidden'
  },
  map: {
    flex: 1
  },
  webHint: {
    color: '#94A3B8',
    lineHeight: 22
  },
  spotRow: {
    backgroundColor: '#0B1220',
    borderRadius: 18,
    padding: 14,
    gap: 8,
    borderWidth: 1,
    borderColor: '#1E293B'
  },
  spotHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12
  },
  spotName: {
    color: '#F8FAFC',
    fontWeight: '700',
    flex: 1
  },
  spotState: {
    color: '#F59E0B',
    fontSize: 12,
    fontWeight: '700'
  },
  spotBody: {
    color: '#CBD5E1',
    lineHeight: 22
  }
});
