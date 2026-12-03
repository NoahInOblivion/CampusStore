import { ScrollView, StyleSheet, Text, View, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getTheme, RADII, SPACING } from '@/theme/tokens';

export default function ExploreScreen() {
  const theme = getTheme(useColorScheme());

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.textPrimary }]}>Explore CampusStore</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Tools to make school cool.
          </Text>
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <Text style={[styles.cardTitle, { color: theme.textPrimary }]}>
            Student Union Pickup Desk
          </Text>
          <Text style={[styles.cardBody, { color: theme.textSecondary }]}>
            Open Monday to Saturday, 8:30 AM – 9:30 PM. Browse stationery, snacks, bottles, and
            hostel room gear right from your phone.
          </Text>
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <Text style={[styles.cardTitle, { color: theme.textPrimary }]}>
            Campus Browsing Tips
          </Text>
          <Text style={[styles.cardBody, { color: theme.textSecondary }]}>
            Switch to the Home tab to explore categories and check item prices in INR before
            visiting the Student Union counter.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.lg,
    gap: SPACING.lg,
  },
  header: {
    gap: SPACING.xs,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500',
  },
  card: {
    borderRadius: RADII.card,
    borderWidth: 1,
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
  cardBody: {
    fontSize: 14,
    lineHeight: 21,
  },
});
