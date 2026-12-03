import { ScrollView, StyleSheet, Text, TextInput, View, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getTheme, RADII, SPACING } from '@/theme/tokens';

export default function HomeScreen() {
  const theme = getTheme(useColorScheme());

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Header with horizontal row for app title and campus location */}
        <View
          style={[
            styles.headerCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <View style={styles.headerRow}>
            <View style={styles.brandBlock}>
              <Text style={[styles.appName, { color: theme.textPrimary }]}>CampusStore</Text>
              <Text style={[styles.tagline, { color: theme.textSecondary }]}>
                Tools to make school cool.
              </Text>
            </View>
            <View style={[styles.locationPill, { backgroundColor: theme.accentSoft }]}>
              <Text style={[styles.locationText, { color: theme.accentSoftText }]}>
                Main Campus • Student Union
              </Text>
            </View>
          </View>
        </View>

        {/* Search input (uncontrolled in A1) */}
        <View style={styles.searchSection}>
          <TextInput
            style={[
              styles.searchInput,
              {
                backgroundColor: theme.surface,
                borderColor: theme.border,
                color: theme.textPrimary,
              },
            ]}
            placeholder="Search notebooks, snacks, bottles, dorm gear..."
            placeholderTextColor={theme.textSecondary}
          />
        </View>

        {/* Shop by Category intro section */}
        <View
          style={[
            styles.sectionCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
            Shop by Category
          </Text>
          <Text style={[styles.sectionSubtitle, { color: theme.textSecondary }]}>
            Browse everyday campus essentials curated for lectures, late-night study sessions,
            and hostel life. Select a category once the catalog opens up.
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
  headerCard: {
    borderRadius: RADII.card,
    borderWidth: 1,
    padding: SPACING.lg,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  brandBlock: {
    flexShrink: 1,
    gap: SPACING.xs,
  },
  appName: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 14,
    fontWeight: '500',
  },
  locationPill: {
    borderRadius: RADII.pill,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
  },
  locationText: {
    fontSize: 12,
    fontWeight: '700',
  },
  searchSection: {
    width: '100%',
  },
  searchInput: {
    borderRadius: RADII.input,
    borderWidth: 1,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 12,
    fontSize: 15,
  },
  sectionCard: {
    borderRadius: RADII.card,
    borderWidth: 1,
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  sectionSubtitle: {
    fontSize: 14,
    lineHeight: 21,
  },
});
