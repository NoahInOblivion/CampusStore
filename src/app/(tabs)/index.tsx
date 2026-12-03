import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryCard } from '@/components/CategoryCard';
import { categories, Category } from '@/data/categories';
import { getTheme, RADII, SPACING } from '@/theme/tokens';

export default function HomeScreen() {
  const theme = getTheme(useColorScheme());
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const trimmedQuery = searchQuery.trim();

  function handleCategoryPress(category: Category) {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  }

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

        {/* Controlled search input + conditional Clear button & preview */}
        <View style={styles.searchSection}>
          <View
            style={[
              styles.searchRow,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={[styles.searchInput, { color: theme.textPrimary }]}
              placeholder="Search notebooks, snacks, bottles, dorm gear..."
              placeholderTextColor={theme.textSecondary}
              returnKeyType="search"
            />
            {searchQuery.length > 0 && (
              <Pressable
                onPress={() => setSearchQuery('')}
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                style={[styles.clearButton, { backgroundColor: theme.surfaceMuted }]}>
                <Text style={[styles.clearText, { color: theme.danger }]}>Clear</Text>
              </Pressable>
            )}
          </View>

          {trimmedQuery.length > 0 && (
            <View style={[styles.previewPill, { backgroundColor: theme.accentSoft }]}>
              <Text style={[styles.previewText, { color: theme.accentSoftText }]}>
                Searching for: {trimmedQuery}
              </Text>
            </View>
          )}
        </View>

        {/* Shop by Category section + data-driven 2-column flexWrap grid */}
        <View style={styles.categorySection}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
              Shop by Category
            </Text>
            <Text style={[styles.sectionSubtitle, { color: theme.textSecondary }]}>
              Browse everyday campus essentials curated for lectures, study nights, and hostel
              life.
            </Text>
          </View>

          <View style={styles.grid}>
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onPress={handleCategoryPress}
              />
            ))}
          </View>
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
    gap: SPACING.sm,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADII.input,
    borderWidth: 1,
    paddingLeft: SPACING.lg,
    paddingRight: SPACING.sm,
    gap: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 11,
    fontSize: 15,
  },
  clearButton: {
    borderRadius: RADII.button,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
  },
  clearText: {
    fontSize: 13,
    fontWeight: '700',
  },
  previewPill: {
    borderRadius: RADII.input,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  previewText: {
    fontSize: 13,
    fontWeight: '600',
  },
  categorySection: {
    gap: SPACING.md,
  },
  sectionHeader: {
    gap: SPACING.xs,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  sectionSubtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: SPACING.md,
  },
});
