import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

type OutputPanelProps = {
  title: string;
  description: string;
  output: string;
  onCopy: () => void;
  copied: boolean;
  editable?: boolean;
  onOutputChange?: (value: string) => void;
  onLoadSchema?: () => void;
  loadError?: string | null;
};

export function OutputPanel({
  title,
  description,
  output,
  onCopy,
  copied,
  editable = false,
  onOutputChange,
  onLoadSchema,
  loadError = null,
}: OutputPanelProps) {
  return (
    <Card className="flex h-full min-h-[680px] flex-col">
      <CardHeader className="flex-row items-center justify-between gap-3">
        <div>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
        <div className="flex items-center gap-2">
          {editable ? (
            <Button
              variant="outline"
              size="sm"
              type="button"
              onClick={onLoadSchema}
            >
              Load Schema
            </Button>
          ) : null}
          <Button variant="outline" size="sm" type="button" onClick={onCopy}>
            <Copy className="h-4 w-4" />
            {copied ? "Copied" : "Copy"}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        {editable ? (
          <div className="flex h-full flex-col gap-2">
            <Textarea
              value={output}
              onChange={(event) => onOutputChange?.(event.target.value)}
              className="h-full min-h-[580px] resize-none rounded-xl border-[#8ab4ff]/35 bg-[#0d1a2d] p-4 font-mono text-xs leading-5 text-[#e2edf7] placeholder:text-[#9fb3c8]"
            />
            {loadError ? (
              <p className="text-xs font-medium text-[#fca5a5]">{loadError}</p>
            ) : null}
          </div>
        ) : (
          <pre className="h-full min-h-[580px] overflow-auto rounded-xl border border-[#8ab4ff]/35 bg-[#0d1a2d] p-4 text-xs text-[#e2edf7]">
            <code>{output}</code>
          </pre>
        )}
      </CardContent>
    </Card>
  );
}
