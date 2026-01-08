
import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export const placeholderImages: ImagePlaceholder[] = data.placeholderImages;

export const getPlaceholderImage = (id: string): ImagePlaceholder | undefined => {
  return placeholderImages.find(img => img.id === id);
};

export const getHeroImages = (): ImagePlaceholder[] => {
  return placeholderImages.filter(img => img.id.startsWith('hero-'));
};

export const getGalleryImages = (): ImagePlaceholder[] => {
    return placeholderImages.filter(img => img.id.startsWith('eva-'));
};

export const getAlbumImages = (): ImagePlaceholder[] => {
  return placeholderImages.filter(img => img.id.startsWith('album-'));
};
