import { imageRoute } from "@/lib/api/landing-image";
import { LANDING_API } from "@/lib/api/landing-origin";

export const GET = imageRoute(`${LANDING_API}/goals/images`);
