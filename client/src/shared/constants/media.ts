import { sizeAdaptiv } from './sizes';

export const MEDIA = {
  phone_small: `@media (max-width: ${sizeAdaptiv.phone_small}px)`,
  phone: `@media (max-width: ${sizeAdaptiv.phone}px)`,
  tablet: `@media (max-width: ${sizeAdaptiv.tablet}px)`,
  main: `@media (max-width: ${sizeAdaptiv.main}px)`,
  laptop: `@media (max-width: ${sizeAdaptiv.laptop}px)`,
};
