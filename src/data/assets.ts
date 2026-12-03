import { ImageSourcePropType } from 'react-native';

const LOCAL_CATALOG_IMAGES: Record<string, ImageSourcePropType> = {
  'cat-stationery': require('@/assets/images/catalog/cat-stationery.png'),
  'cat-snacks': require('@/assets/images/catalog/cat-snacks.png'),
  'cat-bottles': require('@/assets/images/catalog/cat-bottles.png'),
  'cat-room': require('@/assets/images/catalog/cat-room.png'),
  'prod-notebook': require('@/assets/images/catalog/prod-notebook.png'),
  'prod-pens': require('@/assets/images/catalog/prod-pens.png'),
  'prod-highlighters': require('@/assets/images/catalog/prod-highlighters.png'),
  'prod-ramen': require('@/assets/images/catalog/prod-ramen.png'),
  'prod-trailmix': require('@/assets/images/catalog/prod-trailmix.png'),
  'prod-oatbars': require('@/assets/images/catalog/prod-oatbars.png'),
  'prod-flask': require('@/assets/images/catalog/prod-flask.png'),
  'prod-sipper': require('@/assets/images/catalog/prod-sipper.png'),
  'prod-mug': require('@/assets/images/catalog/prod-mug.png'),
  'prod-lamp': require('@/assets/images/catalog/prod-lamp.png'),
  'prod-laundry': require('@/assets/images/catalog/prod-laundry.png'),
  'prod-extension': require('@/assets/images/catalog/prod-extension.png'),
};

/**
 * Resolves a string asset key (for bundled local PNGs) or an HTTPS URL into a React Native image source.
 */
export function resolveCatalogImage(imageKey: string): ImageSourcePropType | null {
  if (imageKey in LOCAL_CATALOG_IMAGES) {
    return LOCAL_CATALOG_IMAGES[imageKey];
  }
  if (imageKey.startsWith('http://') || imageKey.startsWith('https://')) {
    return { uri: imageKey };
  }
  return null;
}
