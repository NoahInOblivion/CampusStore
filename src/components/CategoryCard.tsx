import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View, useColorScheme } from 'react-native';

import { resolveCatalogImage } from '@/data/assets';
import { Category } from '@/data/categories';
import { getTheme, RADII, SPACING } from '@/theme/tokens';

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
          opacity: pressed ? 0.88 : 1,
        },
        !theme.isDark && styles.lightElevation,
      ]}>
      <View style={[styles.imageContainer, { backgroundColor: theme.surfaceMuted }]}>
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
  lightElevation: {
    elevation: 2,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },
  imageContainer: {
    width: '100%',
    height: 108,
    borderRadius: RADII.input,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.sm,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  fallbackInitial: {
    fontSize: 24,
    fontWeight: '800',
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 20,
    textAlign: 'center',
  },
});
