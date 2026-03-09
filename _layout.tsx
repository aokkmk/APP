import { Tabs } from 'expo-router';
import { Text } from 'react-native';

const TabIcon = ({ emoji, focused }: { emoji: string; focused: boolean }) => (
  <Text style={{ fontSize: focused ? 18 : 16, opacity: focused ? 1 : 0.7 }}>{emoji}</Text>
);

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#0B1220',
          borderTopColor: '#1E293B',
          height: 88,
          paddingTop: 8,
          paddingBottom: 16
        },
        tabBarActiveTintColor: '#F8FAFC',
        tabBarInactiveTintColor: '#94A3B8',
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '700'
        }
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: '漂流',
          tabBarIcon: ({ focused }) => <TabIcon emoji="🧭" focused={focused} />
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: '地图',
          tabBarIcon: ({ focused }) => <TabIcon emoji="🗺️" focused={focused} />
        }}
      />
      <Tabs.Screen
        name="journal"
        options={{
          title: '日记',
          tabBarIcon: ({ focused }) => <TabIcon emoji="📓" focused={focused} />
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: '我的',
          tabBarIcon: ({ focused }) => <TabIcon emoji="✨" focused={focused} />
        }}
      />
    </Tabs>
  );
}
