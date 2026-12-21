"use client";

import { GridFourIcon, SquareIcon, SquareSplitHorizontalIcon } from "@phosphor-icons/react";
import PillGroup from "@/components/common/PillGroup";
import { useI18n } from "@/lib/i18n/provider";
import { LIST_VIEWS, type ListView } from "../lib/list-search";

const ICON = { big: SquareIcon, list: SquareSplitHorizontalIcon, grid: GridFourIcon };

/** How many cards stand in a row. */
const ViewSwitch = ({ value, onChange }: { value: ListView; onChange: (view: ListView) => void }) => {
  const { t } = useI18n();
  const labels = { big: t.centers.viewBig, list: t.centers.viewList, grid: t.centers.viewGrid };

  return (
    <PillGroup
      label={t.centers.view}
      value={value}
      onChange={onChange}
      className="w-40 shrink-0"
      options={LIST_VIEWS.map((view) => {
        const Icon = ICON[view];
        return {
          value: view,
          label: (
            <span title={labels[view]} className="grid place-items-center">
              <Icon size={22} aria-hidden />
              <span className="sr-only">{labels[view]}</span>
            </span>
          ),
        };
      })}
    />
  );
};

export default ViewSwitch;
