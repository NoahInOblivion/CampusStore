import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View, useColorScheme } from 'react-native';

import { resolveCatalogImage } from '@/data/assets';
import { Product } from '@/data/products';
import { getTheme, MONO_FONT, RADII, SPACING } from '@/theme/tokens';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export function ProductCard({ product, onAdd }: ProductCardProps) {
  const theme = getTheme(useColorScheme());
  const [imageError, setImageError] = useState(false);
  const imageSource = resolveCatalogImage(product.image);

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.surface, borderColor: theme.border },
      ]}>
      <View
        style={[
          styles.imageContainer,
          { backgroundColor: theme.surfaceMuted, borderColor: theme.border },
        ]}>
        {imageSource && !imageError ? (
          <Image
            source={imageSource}
            style={styles.image}
            resizeMode="contain"
            onError={() => setImageError(true)}
          />
        ) : (
          <Text style={[styles.fallbackText, { color: theme.accent }]}>
            {product.name.slice(0, 2).toUpperCase()}
          </Text>
        )}
      </View>

      <View style={styles.infoBlock}>
        <Text style={[styles.name, { color: theme.textPrimary }]} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={[styles.quantity, { color: theme.textSecondary }]} numberOfLines={1}>
          {product.quantity}
        </Text>
      </View>

      <View style={styles.footerRow}>
        <Text style={[styles.price, { color: theme.highlight }]}>₹{product.price}</Text>
        <Pressable
          onPress={() => onAdd(product)}
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}
          android_ripple={{ color: theme.accentSoft }}
          style={({ pressed }) => [
            styles.addButton,
            { backgroundColor: theme.accent, opacity: pressed ? 0.82 : 1 },
          ]}>
          <Text style={[styles.addButtonText, { color: theme.accentText }]}>[ADD]</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    borderRadius: RADII.card,
    borderWidth: 1,
    padding: SPACING.md,
    gap: SPACING.sm,
    justifyContent: 'space-between',
  },
  imageContainer: {
    width: '100%',
    height: 108,
    borderRadius: RADII.input,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.sm,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  fallbackText: {
    fontSize: 22,
    fontWeight: '800',
    fontFamily: MONO_FONT,
  },
  infoBlock: {
    gap: SPACING.xs,
  },
  name: {
    fontSize: 13,
    fontWeight: '700',
    fontFamily: MONO_FONT,
    lineHeight: 18,
    minHeight: 36,
  },
  quantity: {
    fontSize: 12,
    fontWeight: '500',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: SPACING.xs,
  },
  price: {
    fontSize: 16,
    fontWeight: '800',
    fontFamily: MONO_FONT,
  },
  addButton: {
    borderRadius: RADII.button,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
  },
  addButtonText: {
    fontSize: 11,
    fontWeight: '800',
    fontFamily: MONO_FONT,
    letterSpacing: 0.3,
  },
});
