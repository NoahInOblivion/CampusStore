import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { resolveCatalogImage } from '@/data/assets';
import { categories } from '@/data/categories';
import { getTheme, RADII, SPACING } from '@/theme/tokens';

export default function CategoryDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const theme = getTheme(useColorScheme());

  const category = categories.find((item) => item.id === id);

  if (!category) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]} edges={['bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.centerContainer}>
          <View
            style={[
              styles.card,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <Text style={[styles.notFoundBadge, { color: theme.danger }]}>404</Text>
            <Text style={[styles.title, { color: theme.textPrimary }]}>Category not found</Text>
            <Text style={[styles.bodyText, { color: theme.textSecondary }]}>
              We could not find a campus category matching ID &ldquo;{id ?? 'unknown'}&rdquo;.
            </Text>
            <Pressable
              onPress={() => router.back()}
              accessibilityRole="button"
              style={[styles.backButton, { backgroundColor: theme.accent }]}>
              <Text style={[styles.backButtonText, { color: theme.accentText }]}>
                Back to Home
              </Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  const imageSource = resolveCatalogImage(category.image);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]} edges={['bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      <View style={styles.container}>
        <View
          style={[
            styles.heroCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          {imageSource && (
            <View style={[styles.imageWell, { backgroundColor: theme.surfaceMuted }]}>
              <Image source={imageSource} style={styles.heroImage} resizeMode="contain" />
            </View>
          )}
          <Text style={[styles.title, { color: theme.textPrimary }]}>{category.name}</Text>
          <Text style={[styles.bodyText, { color: theme.textSecondary }]}>
            Products coming next. Stay tuned as campus inventory is linked to this category.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  container: {
    flex: 1,
    padding: SPACING.lg,
  },
  card: {
    borderRadius: RADII.card,
    borderWidth: 1,
    padding: SPACING.xl,
    alignItems: 'center',
    gap: SPACING.md,
  },
  heroCard: {
    borderRadius: RADII.card,
    borderWidth: 1,
    padding: SPACING.xl,
    alignItems: 'center',
    gap: SPACING.md,
  },
  imageWell: {
    width: 112,
    height: 112,
    borderRadius: RADII.card,
    padding: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  notFoundBadge: {
    fontSize: 28,
    fontWeight: '800',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  backButton: {
    marginTop: SPACING.sm,
    borderRadius: RADII.button,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
  },
  backButtonText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
