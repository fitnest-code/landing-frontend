import {
  BodyPartMuscleIcon,
  Dumbbell01Icon,
  HeartCheckIcon,
  WeightScaleIcon,
  WorkoutRunIcon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import type { LandingGoal } from "@/lib/api/landing";

export type DisplayGoal = {
  id: string;
  title: string;
  imageSrc: string | null;
  icon: IconSvgElement;
};

/** Shown when the goal has no picture, or its picture fails to load. */
export function goalIcon(code: string): IconSvgElement {
  const key = code.toLowerCase();
  if (key.includes("muscle")) return BodyPartMuscleIcon;
  if (key.includes("endur")) return WorkoutRunIcon;
  if (key.includes("life") || key.includes("health")) return HeartCheckIcon;
  if (key.includes("shape")) return Dumbbell01Icon;
  return WeightScaleIcon;
}

export function mapApiGoal(goal: LandingGoal): DisplayGoal {
  return {
    id: goal.code,
    title: goal.title,
    imageSrc: goal.imageUrl,
    icon: goalIcon(goal.code),
  };
}
