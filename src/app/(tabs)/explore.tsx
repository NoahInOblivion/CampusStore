import { useRouter } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories, Category } from '@/data/categories';
import { getTheme, MONO_FONT, RADII, SPACING } from '@/theme/tokens';

export default function ExploreScreen() {
  const theme = getTheme(useColorScheme());
  const router = useRouter();

  function handleCategoryLink(category: Category) {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Header Card */}
        <View
          style={[
            styles.card,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <View style={styles.headerRow}>
            <View style={styles.headerTextBlock}>
              <Text style={[styles.title, { color: theme.textPrimary }]}>
                &gt;_ Explore CampusStore
              </Text>
              <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
                Tools to make school cool. — Main Campus Directory
              </Text>
            </View>
            <View
              style={[
                styles.badgeBox,
                { backgroundColor: theme.accentSoft, borderColor: theme.border },
              ]}>
              <Text style={[styles.badgeText, { color: theme.accent }]}>DIR</Text>
            </View>
          </View>
        </View>

        {/* Pickup Counter Card */}
        <View
          style={[
            styles.card,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <Text style={[styles.cardTitle, { color: theme.accent }]}>
            {"// Pickup Counter"}
          </Text>
          <Text style={[styles.cardBody, { color: theme.textSecondary }]}>
            Main Campus • Student Union, open Monday to Saturday from 8:30 AM to 9:30 PM.
          </Text>
        </View>

        {/* Jump to a Category Hyperlinks Card */}
        <View
          style={[
            styles.card,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <Text style={[styles.cardTitle, { color: theme.accent }]}>
            {"// Jump to a Category"}
          </Text>
          <Text style={[styles.cardBody, { color: theme.textSecondary }]}>
            Tap any aisle below to open its category screen directly:
          </Text>

          <View style={styles.linksContainer}>
            {categories.map((category) => (
              <Pressable
                key={category.id}
                onPress={() => handleCategoryLink(category)}
                accessibilityRole="link"
                accessibilityLabel={`Open ${category.name}`}
                android_ripple={{ color: theme.accentSoft }}
                style={({ pressed }) => [
                  styles.linkPill,
                  {
                    backgroundColor: theme.accentSoft,
                    borderColor: theme.border,
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}>
                <Text style={[styles.linkText, { color: theme.accentSoftText }]}>
                  /{category.id} · {category.name} →
                </Text>
              </Pressable>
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
  card: {
    borderRadius: RADII.card,
    borderWidth: 1,
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: SPACING.md,
  },
  headerTextBlock: {
    flex: 1,
    gap: SPACING.xs,
  },
  title: {
    fontSize: 21,
    fontWeight: '800',
    fontFamily: MONO_FONT,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 19,
  },
  badgeBox: {
    borderRadius: RADII.pill,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '800',
    fontFamily: MONO_FONT,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    fontFamily: MONO_FONT,
  },
  cardBody: {
    fontSize: 14,
    lineHeight: 20,
  },
  linksContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
  linkPill: {
    borderRadius: RADII.pill,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  linkText: {
    fontSize: 13,
    fontWeight: '700',
    fontFamily: MONO_FONT,
  },
});
