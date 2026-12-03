import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProductCard } from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { Product, products } from '@/data/products';
import { getTheme, MONO_FONT, RADII, SPACING } from '@/theme/tokens';

export default function CategoryDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const theme = getTheme(useColorScheme());

  const category = categories.find((item) => item.id === id);

  function handleAddProduct(product: Product) {
    Alert.alert('Cart Coming Soon', `${product.name} — cart is coming soon!`);
  }

  // Distinct fallback view for unknown category routes (e.g. /category/999)
  if (!category) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]} edges={['bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.centerContainer}>
          <View
            style={[
              styles.stateCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <Text style={[styles.notFoundBadge, { color: theme.danger }]}>ERR::404</Text>
            <Text style={[styles.stateTitle, { color: theme.textPrimary }]}>
              Category not found
            </Text>
            <Text style={[styles.bodyText, { color: theme.textSecondary }]}>
              No campus aisle matched route parameter &ldquo;{id ?? 'unknown'}&rdquo;.
            </Text>
            <Pressable
              onPress={() => router.back()}
              accessibilityRole="button"
              style={[styles.actionButton, { backgroundColor: theme.accent }]}>
              <Text style={[styles.actionButtonText, { color: theme.accentText }]}>
                [ Back to Home ]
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
      <FlatList
        data={categoryProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ProductCard product={item} onAdd={handleAddProduct} />
        )}
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <Text style={[styles.categoryTitle, { color: theme.textPrimary }]}>
              &gt;_ {category.name}
            </Text>
            <Text style={[styles.countText, { color: theme.textSecondary }]}>
              {`// ${categoryProducts.length} ${
                categoryProducts.length === 1 ? 'item indexed' : 'items indexed'
              }`}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View
            style={[
              styles.stateCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <View
              style={[
                styles.emptyPill,
                { backgroundColor: theme.accentSoft, borderColor: theme.border },
              ]}>
              <Text style={[styles.emptyPillText, { color: theme.accentSoftText }]}>
                [ SHELF_EMPTY ]
              </Text>
            </View>
            <Text style={[styles.stateTitle, { color: theme.textPrimary }]}>
              No products in {category.name} yet
            </Text>
            <Text style={[styles.bodyText, { color: theme.textSecondary }]}>
              This category is valid, but zero items are currently stocked. Check back after
              the next Student Union restock.
            </Text>
            <Pressable
              onPress={() => router.back()}
              accessibilityRole="button"
              style={[styles.actionButton, { backgroundColor: theme.accent }]}>
              <Text style={[styles.actionButtonText, { color: theme.accentText }]}>
                [ Browse Other Categories ]
              </Text>
            </Pressable>
          </View>
        }
      />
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
  listContent: {
    padding: SPACING.lg,
    flexGrow: 1,
  },
  headerBlock: {
    gap: SPACING.xs,
    marginBottom: SPACING.lg,
  },
  categoryTitle: {
    fontSize: 20,
    fontWeight: '800',
    fontFamily: MONO_FONT,
    letterSpacing: -0.3,
  },
  countText: {
    fontSize: 13,
    fontWeight: '600',
    fontFamily: MONO_FONT,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  stateCard: {
    borderRadius: RADII.card,
    borderWidth: 1,
    padding: SPACING.xl,
    alignItems: 'center',
    gap: SPACING.md,
  },
  notFoundBadge: {
    fontSize: 24,
    fontWeight: '800',
    fontFamily: MONO_FONT,
  },
  emptyPill: {
    borderRadius: RADII.pill,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
  },
  emptyPillText: {
    fontSize: 12,
    fontWeight: '700',
    fontFamily: MONO_FONT,
  },
  stateTitle: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: MONO_FONT,
    textAlign: 'center',
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  actionButton: {
    marginTop: SPACING.sm,
    borderRadius: RADII.button,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
  },
  actionButtonText: {
    fontSize: 13,
    fontWeight: '800',
    fontFamily: MONO_FONT,
  },
});
