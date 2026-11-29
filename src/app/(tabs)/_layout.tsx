import { Tabs } from 'expo-router';

const colors = {
  active: '#1F6B4B',
  inactive: '#718176',
  border: '#E3E9E0',
};

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.active,
        tabBarInactiveTintColor: colors.inactive,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: colors.border,
          paddingTop: 8,
          paddingBottom: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Home', tabBarAccessibilityLabel: 'Home tab' }}
      />
      <Tabs.Screen
        name="pickup"
        options={{ title: 'Pickup', tabBarAccessibilityLabel: 'Pickup tab' }}
      />
      <Tabs.Screen
        name="recycle"
        options={{ title: 'Recycle', tabBarAccessibilityLabel: 'Recycle tab' }}
      />
      <Tabs.Screen
        name="profile"
        options={{ title: 'Profile', tabBarAccessibilityLabel: 'Profile tab' }}
      />
    </Tabs>
  );
}
