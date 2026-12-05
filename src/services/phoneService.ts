import type { Phone } from "@/types/phone";
import phonesData from "@/data/phones.json";

export function getPhones(): Phone[] {
  return phonesData;
}
