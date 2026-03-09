import { WandSparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { FieldSummary } from "@/hooks/use-schema-type-creator";

type CreatorHeaderProps = {
  widgetName: string;
  onWidgetNameChange: (value: string) => void;
  fieldCount: number;
  summary: FieldSummary;
  onGenerate: () => void;
  generationError?: string | null;
};

export function CreatorHeader({
  widgetName,
  onWidgetNameChange,
  fieldCount,
  summary,
  onGenerate,
  generationError = null,
}: CreatorHeaderProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#8ab4ff]/30 bg-[#0f1b2f]/65 p-6 shadow-[0_26px_56px_-34px_rgba(2,8,23,0.95)] backdrop-blur-xl">
      <div className="pointer-events-none absolute -left-20 -top-20 h-44 w-44 rounded-full bg-[#38bdf8]/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 -bottom-20 h-44 w-44 rounded-full bg-[#fb923c]/20 blur-3xl" />

      <div className="relative z-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <Badge className="bg-[#153a63]/70 text-[#d9ecff]">
            Schema + Type Creator
          </Badge>
          <h1 className="text-2xl font-bold tracking-tight text-[#eef6ff] md:text-3xl">
            Widget Schema and Type Generator
          </h1>
          <p className="max-w-3xl text-sm text-[#9db6cd] md:text-base">
            Build your widget fields in column one, then click generate to get
            production-ready `schema.json` and `type.ts` output in the next two
            columns.
          </p>
        </div>

        <div className="grid w-full gap-3 sm:grid-cols-[1fr_auto] lg:w-[460px]">
          <div className="space-y-2">
            <Label htmlFor="widget-name">Widget Type Name</Label>
            <Input
              id="widget-name"
              value={widgetName}
              onChange={(event) => onWidgetNameChange(event.target.value)}
              placeholder="HeroBanner"
            />
          </div>
          <Button className="h-10 self-end" onClick={onGenerate} type="button">
            <WandSparkles className="h-4 w-4" />
            Generate
          </Button>
        </div>
      </div>

      {generationError ? (
        <p className="relative z-10 mt-3 text-sm font-medium text-[#fca5a5]">
          {generationError}
        </p>
      ) : null}

      <div className="relative z-10 mt-4 flex flex-wrap gap-2 text-xs text-[#b7d0e9]">
        <Badge>{fieldCount} root fields</Badge>
        <Badge>{summary.nestedCount} nested groups</Badge>
        <Badge>{summary.primitiveCount} primitive roots</Badge>
        <Badge>{summary.childCount} nested child fields</Badge>
      </div>
    </div>
  );
}
