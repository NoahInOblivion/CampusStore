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
import { getTheme, MONO_FONT, RADII, SPACING } from '@/theme/tokens';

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
        {/* Retro Noir Terminal header */}
        <View
          style={[
            styles.headerCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <View style={styles.terminalTopBar}>
            <Text style={[styles.terminalStatus, { color: theme.accent }]}>
              ● SYS::ONLINE
            </Text>
            <View
              style={[
                styles.locationPill,
                { backgroundColor: theme.accentSoft, borderColor: theme.border },
              ]}>
              <Text style={[styles.locationText, { color: theme.accentSoftText }]}>
                Main Campus • Student Union
              </Text>
            </View>
          </View>

          <View style={styles.headerRow}>
            <View style={styles.brandBlock}>
              <Text style={[styles.appName, { color: theme.textPrimary }]}>
                &gt;_ CampusStore
              </Text>
              <Text style={[styles.tagline, { color: theme.textSecondary }]}>
                Tools to make school cool.
              </Text>
            </View>
          </View>
        </View>

        {/* Controlled terminal search input + conditional Clear & preview */}
        <View style={styles.searchSection}>
          <View
            style={[
              styles.searchRow,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <Text style={[styles.promptChar, { color: theme.accent }]}>$</Text>
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={[styles.searchInput, { color: theme.textPrimary }]}
              placeholder="search notebooks, snacks, bottles..."
              placeholderTextColor={theme.textSecondary}
              returnKeyType="search"
            />
            {searchQuery.length > 0 && (
              <Pressable
                onPress={() => setSearchQuery('')}
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                style={[
                  styles.clearButton,
                  { backgroundColor: theme.surfaceMuted, borderColor: theme.border },
                ]}>
                <Text style={[styles.clearText, { color: theme.danger }]}>[CLR]</Text>
              </Pressable>
            )}
          </View>

          {trimmedQuery.length > 0 && (
            <View
              style={[
                styles.previewPill,
                { backgroundColor: theme.accentSoft, borderColor: theme.border },
              ]}>
              <Text style={[styles.previewText, { color: theme.accentSoftText }]}>
                &gt; Searching for: {trimmedQuery}
              </Text>
            </View>
          )}
        </View>

        {/* Shop by Category section + data-driven 2-column flexWrap grid */}
        <View style={styles.categorySection}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
              {"// Shop by Category"}
            </Text>
            <Text style={[styles.sectionSubtitle, { color: theme.textSecondary }]}>
              Browse everyday campus essentials curated for lectures, late-night study, and
              hostel life.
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
    gap: SPACING.md,
  },
  terminalTopBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  terminalStatus: {
    fontSize: 11,
    fontWeight: '700',
    fontFamily: MONO_FONT,
    letterSpacing: 0.6,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: SPACING.sm,
  },
  brandBlock: {
    flexShrink: 1,
    gap: SPACING.xs,
  },
  appName: {
    fontSize: 25,
    fontWeight: '800',
    fontFamily: MONO_FONT,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 14,
    fontFamily: MONO_FONT,
  },
  locationPill: {
    borderRadius: RADII.pill,
    borderWidth: 1,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
  },
  locationText: {
    fontSize: 11,
    fontWeight: '700',
    fontFamily: MONO_FONT,
  },
  searchSection: {
    gap: SPACING.sm,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADII.input,
    borderWidth: 1,
    paddingLeft: SPACING.md,
    paddingRight: SPACING.sm,
    gap: SPACING.sm,
  },
  promptChar: {
    fontSize: 15,
    fontWeight: '800',
    fontFamily: MONO_FONT,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 11,
    fontSize: 14,
    fontFamily: MONO_FONT,
  },
  clearButton: {
    borderRadius: RADII.button,
    borderWidth: 1,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 5,
  },
  clearText: {
    fontSize: 12,
    fontWeight: '700',
    fontFamily: MONO_FONT,
  },
  previewPill: {
    borderRadius: RADII.input,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  previewText: {
    fontSize: 13,
    fontWeight: '600',
    fontFamily: MONO_FONT,
  },
  categorySection: {
    gap: SPACING.md,
  },
  sectionHeader: {
    gap: SPACING.xs,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    fontFamily: MONO_FONT,
    letterSpacing: 0.3,
  },
  sectionSubtitle: {
    fontSize: 13,
    lineHeight: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: SPACING.md,
  },
});
