import { Tabs } from 'expo-router';
import { Image, StyleSheet, useColorScheme } from 'react-native';

import { getTheme, MONO_FONT } from '@/theme/tokens';

const HOME_ICON = require('@/assets/images/tabIcons/home.png');
const EXPLORE_ICON = require('@/assets/images/tabIcons/explore.png');

export default function TabLayout() {
  const theme = getTheme(useColorScheme());

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.accent,
        tabBarInactiveTintColor: theme.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.surface,
          borderTopColor: theme.border,
          borderTopWidth: 1,
        },
        tabBarLabelStyle: styles.tabLabel,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <Image source={HOME_ICON} style={[styles.icon, { tintColor: color }]} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => (
            <Image source={EXPLORE_ICON} style={[styles.icon, { tintColor: color }]} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '700',
    fontFamily: MONO_FONT,
    letterSpacing: 0.4,
  },
});
