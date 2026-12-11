// Photos shown for phones whose image_url is empty in public.products.
// A product's own image_url always wins; this is only a fallback, matched by product name.
import galaxyA56 from "@/assets/phones/galaxy-a56.jpg.asset.json";
import galaxyS25 from "@/assets/phones/galaxy-s25.jpg.asset.json";
import iphone16 from "@/assets/phones/iphone-16.jpg.asset.json";
import iphone16Pro from "@/assets/phones/iphone-16-pro.jpg.asset.json";
import oneplus13 from "@/assets/phones/oneplus-13.jpg.asset.json";
import oneplusNord5 from "@/assets/phones/oneplus-nord-5.jpg.asset.json";
import oppoK13 from "@/assets/phones/oppo-k13.jpg.asset.json";
import oppoReno13 from "@/assets/phones/oppo-reno-13.jpg.asset.json";
import redmiNote14 from "@/assets/phones/redmi-note-14.jpg.asset.json";
import redmiNote14Pro from "@/assets/phones/redmi-note-14-pro.jpg.asset.json";
import vivoT4 from "@/assets/phones/vivo-t4.jpg.asset.json";
import vivoV50 from "@/assets/phones/vivo-v50.jpg.asset.json";

const photos = new Map<string, string>([
  ["iphone 16", iphone16.url],
  ["iphone 16 pro", iphone16Pro.url],
  ["oneplus 13", oneplus13.url],
  ["oneplus nord 5", oneplusNord5.url],
  ["oppo k13", oppoK13.url],
  ["oppo reno 13", oppoReno13.url],
  ["redmi note 14", redmiNote14.url],
  ["redmi note 14 pro", redmiNote14Pro.url],
  ["samsung galaxy a56", galaxyA56.url],
  ["samsung galaxy s25", galaxyS25.url],
  ["vivo t4", vivoT4.url],
  ["vivo v50", vivoV50.url],
]);

export function fallbackPhoto(productName: string): string | null {
  return photos.get(productName.trim().toLowerCase()) ?? null;
}
