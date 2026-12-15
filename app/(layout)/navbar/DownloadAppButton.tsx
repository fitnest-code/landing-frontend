"use client";

import { useState } from "react";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n/provider";
import DownloadAppModal from "@/components/common/DownloadAppModal";

const DownloadAppButton = () => {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        onClick={() => setOpen(true)}
        className="hidden h-11 cursor-pointer group rounded-xl bg-cyan px-5 text-base font-semibold text-brand transition-all duration-300 hover:bg-cyan hover:shadow-[0_8px_24px_rgba(0,219,219,0.45)] motion-safe:hover:-translate-y-0.5 md:inline-flex"
      >
        {t.nav.downloadApp}
        <ArrowUpRightIcon weight="bold" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Button>
      <DownloadAppModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default DownloadAppButton;
