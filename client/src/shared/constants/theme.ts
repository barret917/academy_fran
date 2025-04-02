import { FONTS, FONT_SIZE_TITLE, FONT_WEIGHTS } from "./fonts";
import { COLORS } from "./colors";

export const theme = {
  titleVariants: {
    large: {
      size: `${FONT_SIZE_TITLE.huge}`,
      weight: `${FONT_WEIGHTS.bold}`,
      lineHeight: 60,
      gradient: `${COLORS.gradient}`,
    },
    medium: {
      size: "32px",
      weight: 600,
      color: "gray",
      lineHeight: 44,
      gradient: "linear-gradient(to right, orange, yellow)",
    },
    small: {
      size: "20px",
      weight: 500,
      color: "black",
      lineHeight: 30,
      gradient: "linear-gradient(to right, green, cyan)",
    },
  },
};
