import type { ImageMetadata } from "astro";
import type { Product } from "@/data/products";

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/shots/*/*.png", { eager: true });

/** A screenshot of a product. A wrong name stops the build. */
export function getShot(product: Product, file: string) {
  const image = files[`../assets/shots/${product.slug}/${file}.png`]?.default;
  const shot = product.shots.find(item => item.file === file);
  if (!image || !shot) throw new Error(`Missing screenshot ${product.slug}/${file}`);
  return { ...shot, image, index: product.shots.indexOf(shot) };
}
