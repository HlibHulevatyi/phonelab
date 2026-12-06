import type { Phone } from "@/types/phone";
import phonesData from "@/data/phones.json";

export function getPhones(): Phone[] {
  return phonesData;
}

export function getImageUrl(fileName: string): string {
  return import.meta.env.BASE_URL + 'images/' + fileName
}