import {
  BodyPartMuscleIcon,
  Dumbbell01Icon,
  HeartCheckIcon,
  WeightScaleIcon,
  WorkoutRunIcon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import type { GoalItem } from "../api/types";

const GOALS_IMAGE_PATH =
  /\/(?:api\/v1\/)?(?:public\/landing\/)?goals\/images\/([^/?#]+)/i;
const MEDIA_IMAGE_PATH =
  /\/(?:api\/(?:v1\/)?(?:public\/landing\/)?media(?:\/stream)?|media\/stream)\/([1-9][0-9]{0,18})(?:[/?#].*)?$/i;
const RAW_FILE_ID = /^[A-Za-z0-9._-]{1,128}$/;

export type DisplayGoal = {
  id: string;
  title: string;
  imageSrc: string | null;
  icon: IconSvgElement;
};

function pathnameFrom(url: string): string {
  if (!/^https?:\/\//i.test(url)) return url;
  try {
    return new URL(url).pathname;
  } catch {
    return url;
  }
}

export function resolveGoalImageUrl(
  imageUrl: string | null | undefined,
): string | null {
  const trimmed = imageUrl?.trim();
  if (!trimmed) return null;

  if (
    trimmed.startsWith("/icons/") ||
    trimmed.startsWith("/images/") ||
    trimmed.startsWith("/api/goals-image/") ||
    trimmed.startsWith("/api/media/")
  ) {
    return trimmed;
  }

  if (trimmed.startsWith("/api/proxy/public/landing/goals/images/")) {
    const id = trimmed.slice("/api/proxy/public/landing/goals/images/".length);
    return id ? `/api/goals-image/${id}` : null;
  }

  const pathname = pathnameFrom(trimmed);
  const goalsMatch = pathname.match(GOALS_IMAGE_PATH);
  if (goalsMatch?.[1]) {
    return `/api/goals-image/${encodeURIComponent(goalsMatch[1])}`;
  }

  const mediaMatch = pathname.match(MEDIA_IMAGE_PATH);
  if (mediaMatch?.[1]) {
    return `/api/media/${mediaMatch[1]}`;
  }

  if (RAW_FILE_ID.test(trimmed)) {
    return `/api/goals-image/${encodeURIComponent(trimmed)}`;
  }

  return null;
}

/** Shown when the goal has no picture, or its picture fails to load. */
export function goalIcon(code: string): IconSvgElement {
  const key = code.toLowerCase();
  if (key.includes("muscle")) return BodyPartMuscleIcon;
  if (key.includes("endur")) return WorkoutRunIcon;
  if (key.includes("life") || key.includes("health")) return HeartCheckIcon;
  if (key.includes("shape")) return Dumbbell01Icon;
  return WeightScaleIcon;
}

export function mapApiGoal(goal: GoalItem): DisplayGoal {
  return {
    id: goal.code,
    title: goal.title,
    imageSrc: resolveGoalImageUrl(goal.imageUrl),
    icon: goalIcon(goal.code),
  };
}
