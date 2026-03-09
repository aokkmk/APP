import { useMemo, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import {
  Alert,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import { BadgePill } from '@/src/components/BadgePill';
import { EmptyState } from '@/src/components/EmptyState';
import { PrimaryButton } from '@/src/components/PrimaryButton';
import { Screen } from '@/src/components/Screen';
import { SectionCard } from '@/src/components/SectionCard';
import { StatChip } from '@/src/components/StatChip';
import { TaskCard } from '@/src/components/TaskCard';
import { getCityById, getHiddenSpotById } from '@/src/data/cities';
import { captureImageWithCamera, pickImageFromLibrary } from '@/src/lib/media';
import { completedTaskCount, formatDay, totalWords } from '@/src/lib/utils';
import { useDriftLog } from '@/src/store/DriftLogContext';
import { Task } from '@/src/types/driftlog';

export default function TripDetailScreen() {
  const { tripId } = useLocalSearchParams<{ tripId: string }>();
  const routeTripId = Array.isArray(tripId) ? tripId[0] : tripId;
  const { state, completeTask, finishTrip, exportTrip } = useDriftLog();
  const trip = state.trips.find((item) => item.id === routeTripId);
  const city = getCityById(trip?.cityId);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [note, setNote] = useState('');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [exporting, setExporting] = useState(false);

  const completion = useMemo(() => {
    if (!trip) return { done: 0, total: 0 };
    return { done: completedTaskCount(trip), total: trip.tasks.length };
  }, [trip]);

  if (!trip || !city) {
    return (
      <Screen>
        <EmptyState emoji="🧭" title="这段漂流不存在" description="可能是路由已失效，返回首页重新开始一次漂流吧。" />
        <PrimaryButton title="返回首页" onPress={() => router.replace('/home')} />
      </Screen>
    );
  }

  const openTask = (task: Task) => {
    setSelectedTask(task);
    setNote(task.note ?? '');
    setPhotoUri(task.photoUri ?? null);
  };

  const closeTask = () => {
    setSelectedTask(null);
    setNote('');
    setPhotoUri(null);
    setSaving(false);
  };

  const handleSaveTask = async () => {
    if (!selectedTask) return;
    if (!photoUri) {
      Alert.alert('还差一张照片', '请先拍照或从相册选择一张图片作为打卡记录。');
      return;
    }
    if (note.trim().length < 100) {
      Alert.alert('字数还不够', '请至少写满 100 字，把这次偶遇或感受留下来。');
      return;
    }

    try {
      setSaving(true);
      await completeTask(trip.id, selectedTask.id, {
        note: note.trim(),
        photoUri
      });
      closeTask();
    } catch {
      Alert.alert('保存失败', '这次打卡没有保存成功，请再试一次。');
      setSaving(false);
    }
  };

  const handleFinishTrip = async () => {
    Alert.alert('结束这次漂流？', '结束后这段旅程会进入日记页，你仍然可以导出 PDF。', [
      { text: '再看看', style: 'cancel' },
      {
        text: '确认结束',
        onPress: async () => {
          await finishTrip(trip.id);
        }
      }
    ]);
  };

  const handleExport = async () => {
    try {
      setExporting(true);
      await exportTrip(trip.id);
      Alert.alert('日记已生成', '如果设备支持，系统分享面板已经打开。');
    } catch {
      Alert.alert('导出失败', '请在真机或完整开发环境中再试一次。');
    } finally {
      setExporting(false);
    }
  };

  return (
    <Screen>
      <SectionCard style={[styles.hero, { borderColor: city.accent + '55' }]}>
        <Text style={styles.heroKicker}>{city.name} · 当前漂流</Text>
        <Text style={styles.heroTitle}>{city.hero}</Text>
        <Text style={styles.heroMeta}>开始于 {formatDay(trip.startedAt)}</Text>
        <View style={styles.statsRow}>
          <StatChip label="已完成任务" value={`${completion.done}/${completion.total}`} />
          <StatChip label="已解锁地点" value={trip.unlockedSpotIds.length} />
          <StatChip label="累计字数" value={totalWords(trip)} />
        </View>
        <View style={styles.heroButtons}>
          {trip.status === 'active' ? (
            <PrimaryButton title="结束本次漂流" onPress={handleFinishTrip} style={styles.flexOne} />
          ) : (
            <PrimaryButton title="导出漂流日记" onPress={handleExport} loading={exporting} style={styles.flexOne} />
          )}
          <PrimaryButton title="返回" onPress={() => router.back()} variant="ghost" style={styles.flexOne} />
        </View>
      </SectionCard>

      {trip.badgeIds.length > 0 ? (
        <SectionCard title="本次已解锁徽章">
          <View style={styles.badgeWrap}>
            {trip.badgeIds.map((badgeId) => (
              <BadgePill key={badgeId} badgeId={badgeId} />
            ))}
          </View>
        </SectionCard>
      ) : null}

      <SectionCard title="今日漂流任务清单" subtitle="点开任务可以查看线索、上传照片并写下至少 100 字的漂流记录。">
        {trip.tasks.map((task) => (
          <TaskCard key={task.id} task={task} onPress={() => openTask(task)} />
        ))}
      </SectionCard>

      <Modal visible={!!selectedTask} animationType="slide" transparent onRequestClose={closeTask}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <ScrollView contentContainerStyle={styles.modalScroll}>
            {selectedTask ? (
              <>
                <Text style={styles.modalTitle}>{selectedTask.title}</Text>
                <Text style={styles.modalDescription}>{selectedTask.description}</Text>
                <SectionCard title="任务线索" style={styles.innerCard}>
                  <Text style={styles.innerText}>{selectedTask.clue}</Text>
                </SectionCard>

                <SectionCard title="解锁后的隐藏地点" subtitle={getHiddenSpotById(city.id, selectedTask.hiddenSpotId)?.vibe} style={styles.innerCard}>
                  <Text style={styles.innerText}>
                    {getHiddenSpotById(city.id, selectedTask.hiddenSpotId)?.description ?? '完成后会点亮这处地点。'}
                  </Text>
                </SectionCard>

                <SectionCard title="打卡照片" subtitle="建议拍一张能代表今天心情或现场氛围的照片。" style={styles.innerCard}>
                  {photoUri ? <Image source={{ uri: photoUri }} style={styles.previewImage} /> : null}
                  <View style={styles.heroButtons}>
                    <PrimaryButton
                      title="拍一张"
                      onPress={async () => {
                        const result = await captureImageWithCamera();
                        if (result) setPhotoUri(result);
                      }}
                      variant="ghost"
                      style={styles.flexOne}
                    />
                    <PrimaryButton
                      title="从相册选"
                      onPress={async () => {
                        const result = await pickImageFromLibrary();
                        if (result) setPhotoUri(result);
                      }}
                      variant="ghost"
                      style={styles.flexOne}
                    />
                  </View>
                </SectionCard>

                <SectionCard title="100 字漂流日记" subtitle={selectedTask.journalPrompt} style={styles.innerCard}>
                  <TextInput
                    value={note}
                    onChangeText={setNote}
                    multiline
                    placeholder="写下你在这条任务里看见、闻到、犹豫、决定和记住的东西。"
                    placeholderTextColor="#64748B"
                    style={styles.textArea}
                    textAlignVertical="top"
                  />
                  <Text style={styles.wordCount}>{note.trim().length} / 100</Text>
                </SectionCard>

                <View style={styles.heroButtons}>
                  <PrimaryButton title="取消" onPress={closeTask} variant="ghost" style={styles.flexOne} />
                  <PrimaryButton title="保存并完成任务" onPress={handleSaveTask} loading={saving} style={styles.flexOne} />
                </View>
              </>
            ) : null}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: '#111827'
  },
  heroKicker: {
    color: '#F59E0B',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8
  },
  heroTitle: {
    color: '#F8FAFC',
    fontSize: 24,
    fontWeight: '800',
    lineHeight: 34
  },
  heroMeta: {
    color: '#CBD5E1'
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    flexWrap: 'wrap'
  },
  heroButtons: {
    flexDirection: 'row',
    gap: 12
  },
  flexOne: {
    flex: 1
  },
  badgeWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(2, 6, 23, 0.85)',
    justifyContent: 'flex-end'
  },
  modalSheet: {
    backgroundColor: '#0F172A',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 24,
    gap: 14,
    maxHeight: '92%'
  },
  modalScroll: {
    gap: 14,
    paddingBottom: 24
  },
  modalTitle: {
    color: '#F8FAFC',
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 30
  },
  modalDescription: {
    color: '#CBD5E1',
    lineHeight: 22
  },
  innerCard: {
    backgroundColor: '#111C34'
  },
  innerText: {
    color: '#CBD5E1',
    lineHeight: 22
  },
  previewImage: {
    width: '100%',
    height: 180,
    borderRadius: 18,
    backgroundColor: '#0B1220'
  },
  textArea: {
    backgroundColor: '#0B1220',
    borderRadius: 18,
    minHeight: 160,
    padding: 14,
    color: '#F8FAFC',
    lineHeight: 24,
    borderWidth: 1,
    borderColor: '#1E293B'
  },
  wordCount: {
    color: '#94A3B8',
    fontSize: 12,
    textAlign: 'right'
  }
});
