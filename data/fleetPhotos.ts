import type { StaticImageData } from "next/image";
import urbaniaAisle from "@/assets/fleet/urbania/urbania-aisle.webp";
import urbaniaCabin from "@/assets/fleet/urbania/urbania-cabin.webp";
import urbaniaDashboard from "@/assets/fleet/urbania/urbania-dashboard.webp";
import urbaniaFront from "@/assets/fleet/urbania/urbania-front.webp";
import urbaniaSeatBacks from "@/assets/fleet/urbania/urbania-seat-backs.webp";
import urbaniaSide from "@/assets/fleet/urbania/urbania-side.webp";
import ttCabin from "@/assets/fleet/tempo-traveller/tempo-traveller-cabin.webp";
import ttCeiling from "@/assets/fleet/tempo-traveller/tempo-traveller-ceiling.webp";
import ttFront from "@/assets/fleet/tempo-traveller/tempo-traveller-front.webp";
import ttSeats from "@/assets/fleet/tempo-traveller/tempo-traveller-seats.webp";
import ttSide from "@/assets/fleet/tempo-traveller/tempo-traveller-side.webp";
import type { Locale } from "@/lib/i18n";

/*
 * Real photos of vehicles in the fleet (not AI scenes). Files live in
 * assets/fleet/<vehicle>/ as WebP with metadata stripped. People (including
 * anyone behind a windscreen) and third-party logos on seat covers are
 * blurred or cropped out before a photo is added here.
 */

export type FleetPhoto = { image: StaticImageData; alt: Record<Locale, string> };
export type FleetPhotoSet = { eyebrow: Record<Locale, string>; title: Record<Locale, string>; photos: FleetPhoto[] };

export const urbaniaPhotos: FleetPhotoSet = {
  eyebrow: { en: "Real photos", hi: "असली फ़ोटो" },
  title: { en: "Inside our Force Urbania", hi: "हमारी फ़ोर्स अर्बेनिया, अंदर से" },
  photos: [
    {
      image: urbaniaAisle,
      alt: {
        en: "Force Urbania cabin: rows of black and teal push-back seats with seat belts on both sides of a carpeted aisle",
        hi: "फ़ोर्स अर्बेनिया का केबिन: बीच के रास्ते के दोनों ओर सीट बेल्ट वाली काली-नीली पुश-बैक सीटें",
      },
    },
    {
      image: urbaniaFront,
      alt: { en: "Grey Force Urbania van, front view, at a hotel porch", hi: "होटल के पोर्च पर खड़ी ग्रे फ़ोर्स अर्बेनिया, सामने से" },
    },
    {
      image: urbaniaSide,
      alt: { en: "Grey Force Urbania van, side view with curtained windows", hi: "पर्दों वाली खिड़कियों के साथ ग्रे फ़ोर्स अर्बेनिया, साइड से" },
    },
    {
      image: urbaniaCabin,
      alt: { en: "Passenger rows seen from the back, with a water bottle in each seat-back holder", hi: "पीछे से दिखती सीटें, हर सीट के पीछे पानी की बोतल" },
    },
    {
      image: urbaniaDashboard,
      alt: { en: "Driver's dashboard with a touchscreen music system", hi: "ड्राइवर की सीट से डैशबोर्ड और टचस्क्रीन म्यूज़िक सिस्टम" },
    },
    {
      image: urbaniaSeatBacks,
      alt: { en: "Seat backs with grab handles, bottle holders and window curtains", hi: "सीटों के पीछे हैंडल, बोतल होल्डर और खिड़की के पर्दे" },
    },
  ],
};

export const tempoTravellerPhotos: FleetPhotoSet = {
  eyebrow: { en: "Real photos", hi: "असली फ़ोटो" },
  title: { en: "Inside our tempo traveller", hi: "हमारा टेम्पो ट्रैवलर, अंदर से" },
  photos: [
    {
      image: ttCabin,
      alt: {
        en: "Tempo traveller cabin: grey and blue leatherette seats, blue curtains, overhead luggage racks and a rear bench seat",
        hi: "टेम्पो ट्रैवलर का केबिन: ग्रे-नीली लेदर जैसी सीटें, नीले पर्दे, ऊपर सामान की रैक और पीछे लंबी सीट",
      },
    },
    {
      image: ttFront,
      alt: { en: "White and blue tempo traveller, front view, headlights on", hi: "सफ़ेद-नीला टेम्पो ट्रैवलर, सामने से, हेडलाइट जली हुई" },
    },
    {
      image: ttSeats,
      alt: { en: "Quilted leatherette seats with seat belts", hi: "सीट बेल्ट वाली गद्देदार लेदर जैसी सीटें" },
    },
    {
      image: ttSide,
      alt: { en: "White and blue tempo traveller, side view at night", hi: "सफ़ेद-नीला टेम्पो ट्रैवलर, रात में साइड से" },
    },
    {
      image: ttCeiling,
      alt: { en: "Cabin ceiling with LED light strips, AC vents and overhead luggage racks", hi: "केबिन की छत: LED लाइट, AC वेंट और ऊपर सामान की रैक" },
    },
  ],
};

/** Photo sets shown on the /mumbai keyword pages, by page slug (in order). */
export const mumbaiPagePhotos: Record<string, FleetPhotoSet[]> = {
  "tempo-traveller": [tempoTravellerPhotos, urbaniaPhotos],
};
