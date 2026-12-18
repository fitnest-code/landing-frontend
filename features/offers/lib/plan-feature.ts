import {
  Airplane01Icon,
  Building03Icon,
  CalendarCheckIn01Icon,
  Coins01Icon,
  Dumbbell01Icon,
  MilkBottleIcon,
  SnowIcon,
  StethoscopeIcon,
  TShirtIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { tierOf } from "./tiers";

// shortcut: the API sends only translated text, so icons go by words; match by an id once the API has one.
// Listed in the order shown: first what every plan has, so those rows line up across the cards,
// then what sets the plans apart ("bronze" means the gyms of a lower plan), then the long medical offers.
const FEATURES: { words: { test: (text: string) => boolean }; icon: IconSvgElement }[] = [
  { words: /fitness (zal|hall)|фитнес-зал/i, icon: Dumbbell01Icon },
  { words: /giriş|visit|entr(y|ies)|визит|посещ/i, icon: CalendarCheckIn01Icon },
  { words: /protein|proteyn|протеин/i, icon: MilkBottleIcon },
  { words: /dondurma|freez|замороз/i, icon: SnowIcon },
  { words: /fitcoin/i, icon: Coins01Icon },
  { words: { test: (text) => tierOf(text) === "bronze" }, icon: Building03Icon },
  { words: /geyim|cloth|sportswear|одежд/i, icon: TShirtIcon },
  { words: /tur agent|tour|турфирм|турагент/i, icon: Airplane01Icon },
  { words: /klinika|clinic|клиник|hospital|reabilitasiya|rehab|реабилит/i, icon: StethoscopeIcon },
];

/** Gives each benefit its icon, and the same order on every plan; unknown ones get a tick and go last. */
export const planFeatures = (texts: string[]) =>
  texts
    .map((text) => {
      const found = FEATURES.findIndex(({ words }) => words.test(text));
      return found < 0
        ? { text, icon: Tick02Icon, order: FEATURES.length }
        : { text, icon: FEATURES[found].icon, order: found };
    })
    .sort((left, right) => left.order - right.order);
