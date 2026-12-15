import { unstable_cache } from "next/cache";
import { serverApiClientV2 } from "@/lib/api";
import { gymImageSrc } from "@/lib/api/landing";
import {
  getLandingGymsV2PageServer,
  type LandingGymDetailV2,
  type LandingGymWithPhoto,
} from "@/lib/api/landing-v2";

/** The first picture of a gym that is not its logo. Cached, because the home page is rendered on every visit. */
const getGymPhoto = unstable_cache(
  // A failed request throws, so it is not cached and the next visit tries again.
  async (gymId: string) => {
    const { data } = await serverApiClientV2.get<LandingGymDetailV2>(`/public/landing/gyms/${gymId}`, {
      timeout: 5_000,
    });
    return (data.galleryImageUrls ?? []).find((url) => url && url !== data.coverImageUrl) ?? null;
  },
  ["gym-photo"],
  { revalidate: 300 },
);

/** The first page of gyms with a real photo each; the list itself only has their logos. */
export async function getLandingGymsWithPhotoServer(locale: string): Promise<LandingGymWithPhoto[]> {
  const { items } = await getLandingGymsV2PageServer(locale);
  return Promise.all(
    items.map(async (gym) => {
      const photo = await getGymPhoto(gym.gymId).catch(() => null);
      return { ...gym, photoUrl: photo && gymImageSrc(photo) };
    }),
  );
}
