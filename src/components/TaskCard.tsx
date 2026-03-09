import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Task } from '@/src/types/driftlog';
import { getTaskStatusText } from '@/src/lib/utils';

type TaskCardProps = {
  task: Task;
  onPress: () => void;
};

export const TaskCard = ({ task, onPress }: TaskCardProps) => (
  <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed ? styles.pressed : null]}>
    <View style={styles.row}>
      <Text style={styles.title}>{task.title}</Text>
      <View style={[styles.badge, task.status === 'completed' ? styles.badgeDone : styles.badgePending]}>
        <Text style={[styles.badgeText, task.status === 'completed' ? styles.badgeTextDone : styles.badgeTextPending]}>
          {getTaskStatusText(task)}
        </Text>
      </View>
    </View>
    <Text style={styles.description}>{task.description}</Text>
    <View style={styles.footer}>
      <Text style={styles.meta}>⏱ {task.estimatedMinutes} 分钟</Text>
      <Text style={styles.meta}>🪄 点击查看线索</Text>
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#0B1220',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1E293B',
    gap: 12
  },
  pressed: {
    opacity: 0.9
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start'
  },
  title: {
    flex: 1,
    color: '#F8FAFC',
    fontWeight: '700',
    fontSize: 16,
    lineHeight: 24
  },
  description: {
    color: '#CBD5E1',
    lineHeight: 22,
    fontSize: 14
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8
  },
  meta: {
    color: '#94A3B8',
    fontSize: 12
  },
  badge: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6
  },
  badgeDone: {
    backgroundColor: '#052E16'
  },
  badgePending: {
    backgroundColor: '#1E293B'
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700'
  },
  badgeTextDone: {
    color: '#86EFAC'
  },
  badgeTextPending: {
    color: '#CBD5E1'
  }
});
