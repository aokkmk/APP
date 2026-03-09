import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen } from '@/src/components/Screen';
import { SectionCard } from '@/src/components/SectionCard';
import { BADGES } from '@/src/data/badges';
import { useDriftLog } from '@/src/store/DriftLogContext';
import { Plan } from '@/src/types/driftlog';
import { getPlanLabel } from '@/src/lib/utils';

const PLAN_COPY: Record<Plan, { price: string; desc: string }> = {
  free: {
    price: '0 元',
    desc: '每次旅行 3 个任务，适合体验玩法。'
  },
  monthly: {
    price: '28 元 / 月',
    desc: '无限任务、完整 PDF 导出、隐藏地图。'
  },
  yearly: {
    price: '198 元 / 年',
    desc: '全功能 + 历史日记长期保存 + 专属身份感。'
  }
};

export default function ProfileScreen() {
  const { state, setPlan, allEarnedBadgeIds } = useDriftLog();

  return (
    <Screen>
      <SectionCard title="会员与权限" subtitle="这里先做成产品内可切换的 MVP 版本，方便你后续接真实支付。">
        {(['free', 'monthly', 'yearly'] as Plan[]).map((plan) => {
          const selected = state.plan === plan;
          return (
            <Pressable
              key={plan}
              onPress={() => setPlan(plan)}
              style={[styles.planCard, selected ? styles.planCardSelected : null]}
            >
              <View style={styles.planHeader}>
                <Text style={styles.planTitle}>{getPlanLabel(plan)}</Text>
                <Text style={styles.planPrice}>{PLAN_COPY[plan].price}</Text>
              </View>
              <Text style={styles.planDesc}>{PLAN_COPY[plan].desc}</Text>
              <Text style={styles.planState}>{selected ? '当前已启用' : '点击切换为此计划'}</Text>
            </Pressable>
          );
        })}
      </SectionCard>

      <SectionCard title="我的徽章陈列" subtitle="每一枚徽章都来自一次真实探索，而不是简单打卡。">
        <View style={styles.badgeGrid}>
          {Object.values(BADGES).map((badge) => {
            const unlocked = allEarnedBadgeIds.includes(badge.id);
            return (
              <View key={badge.id} style={[styles.badgeCard, unlocked ? styles.badgeUnlocked : styles.badgeLocked]}>
                <Text style={styles.badgeEmoji}>{badge.emoji}</Text>
                <Text style={styles.badgeName}>{badge.name}</Text>
                <Text style={styles.badgeDesc}>{badge.description}</Text>
                <Text style={styles.badgeState}>{unlocked ? '已获得' : '未解锁'}</Text>
              </View>
            );
          })}
        </View>
      </SectionCard>

      <SectionCard title="这版我已经给你做进项目里的内容">
        <Text style={styles.summaryText}>1. 城市漂流任务生成（免费 3 条 / 订阅 5-8 条）</Text>
        <Text style={styles.summaryText}>2. 任务打卡：照片 + 至少 100 字日记</Text>
        <Text style={styles.summaryText}>3. 隐藏地点解锁地图</Text>
        <Text style={styles.summaryText}>4. 旅行结束后一键导出 PDF 日记</Text>
        <Text style={styles.summaryText}>5. 徽章与订阅位，方便后续接支付和账号体系</Text>
      </SectionCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  planCard: {
    backgroundColor: '#0B1220',
    borderRadius: 22,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: '#1E293B'
  },
  planCardSelected: {
    borderColor: '#F59E0B',
    backgroundColor: '#1B2438'
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    alignItems: 'center'
  },
  planTitle: {
    color: '#F8FAFC',
    fontWeight: '800',
    fontSize: 16
  },
  planPrice: {
    color: '#F59E0B',
    fontWeight: '800'
  },
  planDesc: {
    color: '#CBD5E1',
    lineHeight: 22
  },
  planState: {
    color: '#94A3B8',
    fontSize: 12
  },
  badgeGrid: {
    gap: 12
  },
  badgeCard: {
    borderRadius: 22,
    padding: 16,
    gap: 8,
    borderWidth: 1
  },
  badgeUnlocked: {
    backgroundColor: '#0B1220',
    borderColor: '#334155'
  },
  badgeLocked: {
    backgroundColor: '#111827',
    borderColor: '#1E293B',
    opacity: 0.72
  },
  badgeEmoji: {
    fontSize: 22
  },
  badgeName: {
    color: '#F8FAFC',
    fontWeight: '700',
    fontSize: 16
  },
  badgeDesc: {
    color: '#CBD5E1',
    lineHeight: 22
  },
  badgeState: {
    color: '#F59E0B',
    fontSize: 12,
    fontWeight: '700'
  },
  summaryText: {
    color: '#CBD5E1',
    lineHeight: 24
  }
});
