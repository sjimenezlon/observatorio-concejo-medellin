"use client";

import { TopTicker } from "@/components/layout/top-ticker";

type TickerItem = {
  label: string;
  value: number;
  change: number;
  unit?: string;
};

type TickerSectionProps = {
  serverData?: TickerItem[];
};

export function TickerSection({ serverData }: TickerSectionProps) {
  if (!serverData?.length) return null;
  return <TopTicker items={serverData} />;
}
