import { imageRoute } from "@/lib/api/landing-image";
import { IS_DEV_API, LANDING_API } from "@/lib/api/landing-origin";

// Dev has gyms copied from production, but not their photo files. Production never asks the second address.
export const GET = imageRoute(`${LANDING_API}/media`, ...(IS_DEV_API ? ["https://fitnest.az/api/media"] : []));
