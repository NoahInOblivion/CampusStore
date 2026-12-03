import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View, useColorScheme } from 'react-native';

import { resolveCatalogImage } from '@/data/assets';
import { Category } from '@/data/categories';
import { getTheme, MONO_FONT, RADII, SPACING } from '@/theme/tokens';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export function CategoryCard({ category, onPress }: CategoryCardProps) {
  const theme = getTheme(useColorScheme());
  const [imageError, setImageError] = useState(false);
  const imageSource = resolveCatalogImage(category.image);

  return (
    <Pressable
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}
      android_ripple={{ color: theme.accentSoft }}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: theme.surface,
          borderColor: theme.border,
          opacity: pressed ? 0.85 : 1,
        },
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
          <Text style={[styles.fallbackInitial, { color: theme.accent }]}>
            {category.name.slice(0, 2).toUpperCase()}
          </Text>
        )}
      </View>

      <Text style={[styles.name, { color: theme.textPrimary }]} numberOfLines={2}>
        {category.name}
      </Text>
      <Text style={[styles.routeHint, { color: theme.accent }]}>
        /{category.id} &gt;
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    borderRadius: RADII.card,
    borderWidth: 1,
    padding: SPACING.md,
    gap: SPACING.sm,
    alignItems: 'center',
  },
  imageContainer: {
    width: '100%',
    height: 104,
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
  fallbackInitial: {
    fontSize: 22,
    fontWeight: '800',
    fontFamily: MONO_FONT,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    fontFamily: MONO_FONT,
    lineHeight: 19,
    textAlign: 'center',
  },
  routeHint: {
    fontSize: 11,
    fontWeight: '700',
    fontFamily: MONO_FONT,
  },
});
