import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProductCard } from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { Product, products } from '@/data/products';
import { getTheme, RADII, SPACING } from '@/theme/tokens';

export default function CategoryDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const theme = getTheme(useColorScheme());

  const category = categories.find((item) => item.id === id);

  function handleAddProduct(product: Product) {
    Alert.alert('Cart Coming Soon', `${product.name} — cart is coming soon!`);
  }

  if (!category) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]} edges={['bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.centerContainer}>
          <View
            style={[
              styles.notFoundCard,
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

  const categoryProducts = products.filter((product) => product.categoryId === id);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]} edges={['bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.headerBlock}>
          <Text style={[styles.categoryTitle, { color: theme.textPrimary }]}>
            {category.name}
          </Text>
          <Text style={[styles.countText, { color: theme.textSecondary }]}>
            {categoryProducts.length} campus essentials available
          </Text>
        </View>

        <View style={styles.grid}>
          {categoryProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={handleAddProduct} />
          ))}
        </View>
      </ScrollView>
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
  notFoundCard: {
    borderRadius: RADII.card,
    borderWidth: 1,
    padding: SPACING.xl,
    alignItems: 'center',
    gap: SPACING.md,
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
  scrollContent: {
    padding: SPACING.lg,
    gap: SPACING.lg,
  },
  headerBlock: {
    gap: SPACING.xs,
  },
  categoryTitle: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  countText: {
    fontSize: 13,
    fontWeight: '500',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: SPACING.md,
  },
});
