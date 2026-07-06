"use client";

import { Download, FileText, Sheet, Braces, ChevronDown } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import {
  DropdownMenu,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
  DropdownLabel,
} from "@/components/ui/dropdown";
import type { Vendor } from "@/data/fixtures";

/** Header-level export menu — downloads the pre-generated report files. */
export function ExportMenu({ vendor }: { vendor: Vendor }) {
  const { toast } = useToast();
  const download = (href: string, kind: string) => {
    const a = document.createElement("a");
    a.href = href;
    a.download = "";
    a.click();
    toast({ tone: "success", title: `${kind} downloaded`, description: `${vendor.shortName} report` });
  };

  return (
    <DropdownMenu>
      <DropdownTrigger>
        <button className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[var(--color-primary)] text-white t-body-sm font-medium hover:bg-[var(--color-primary-active)] transition-colors shadow-soft">
          <Download className="h-4 w-4" strokeWidth={2} />
          Export report
          <ChevronDown className="h-4 w-4 opacity-80" strokeWidth={2} />
        </button>
      </DropdownTrigger>
      <DropdownContent>
        <DropdownLabel>Download report</DropdownLabel>
        <DropdownItem icon={FileText} onSelect={() => download(vendor.exports.pdf, "PDF")}>
          PDF — signed-off report
        </DropdownItem>
        <DropdownItem icon={Sheet} onSelect={() => download(vendor.exports.xlsx, "Excel")}>
          Excel — spreadsheet
        </DropdownItem>
        <DropdownItem icon={Braces} onSelect={() => download(vendor.exports.json, "JSON")}>
          JSON — structured data
        </DropdownItem>
      </DropdownContent>
    </DropdownMenu>
  );
}
