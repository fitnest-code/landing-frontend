"use client";

import { useState } from "react";
import DownloadAppModal from "@/components/common/DownloadAppModal";

interface NewsDownloadCtaProps {
  buttonText: string;
}

export default function NewsDownloadCta({ buttonText }: NewsDownloadCtaProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group inline-flex h-12 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-cyan px-4 text-base font-semibold leading-6 text-brand transition-colors duration-300 hover:bg-[#5cebeb] dark:hover:bg-white"
      >
        {buttonText}
      </button>
      <DownloadAppModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}
