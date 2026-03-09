import { ChevronDown, ChevronRight, Plus, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import {
  CHILD_DATA_TYPE_OPTIONS,
  type BuilderPrimitiveDataType,
  type ChildField,
} from "@/lib/generator";

type ChildFieldEditorProps = {
  parentId: string;
  child: ChildField;
  childIndex: number;
  collapsed: boolean;
  onToggleCollapsed: () => void;
  onRemoveChildField: (parentId: string, childId: string) => void;
  onUpdateChildField: (
    parentId: string,
    childId: string,
    updater: (child: ChildField) => ChildField,
  ) => void;
  onUpdateChildDataType: (
    parentId: string,
    childId: string,
    dataType: BuilderPrimitiveDataType,
  ) => void;
  onAddChildChoice: (parentId: string, childId: string) => void;
  onRemoveChildChoice: (
    parentId: string,
    childId: string,
    choiceId: string,
  ) => void;
  onUpdateChildChoice: (
    parentId: string,
    childId: string,
    choiceId: string,
    key: "label" | "value",
    value: string,
  ) => void;
};

export function ChildFieldEditor({
  parentId,
  child,
  childIndex,
  collapsed,
  onToggleCollapsed,
  onRemoveChildField,
  onUpdateChildField,
  onUpdateChildDataType,
  onAddChildChoice,
  onRemoveChildChoice,
  onUpdateChildChoice,
}: ChildFieldEditorProps) {
  return (
    <div className="space-y-3 rounded-md border border-[#8ab4ff]/30 bg-[#122640]/75 p-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            type="button"
            aria-label={
              collapsed ? "Expand child field" : "Collapse child field"
            }
            aria-expanded={!collapsed}
            onClick={onToggleCollapsed}
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </Button>
          <Badge>Child {childIndex + 1}</Badge>
          <Badge className="bg-[#204c7f]/70 text-[#d9edff]">
            {child.dataType}
          </Badge>
          {child.key.trim() ? (
            <span className="text-xs text-[#9bb5cd]">{child.key.trim()}</span>
          ) : null}
        </div>
        <Button
          variant="ghost"
          size="icon"
          type="button"
          aria-label="Remove child field"
          onClick={() => onRemoveChildField(parentId, child.id)}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>

      {collapsed ? null : (
        <>
          <div className="grid gap-2 sm:grid-cols-2">
            <Input
              value={child.key}
              onChange={(event) =>
                onUpdateChildField(parentId, child.id, (currentChild) => ({
                  ...currentChild,
                  key: event.target.value,
                }))
              }
              placeholder="child key"
            />
            <Input
              value={child.label}
              onChange={(event) =>
                onUpdateChildField(parentId, child.id, (currentChild) => ({
                  ...currentChild,
                  label: event.target.value,
                }))
              }
              placeholder="child label"
            />
          </div>

          <div className="grid gap-2">
            <Select
              value={child.dataType}
              options={CHILD_DATA_TYPE_OPTIONS}
              onChange={(event) =>
                onUpdateChildDataType(
                  parentId,
                  child.id,
                  event.target.value as BuilderPrimitiveDataType,
                )
              }
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 text-sm text-[#c7dcf3]">
              <Checkbox
                checked={child.required}
                onChange={(event) =>
                  onUpdateChildField(parentId, child.id, (currentChild) => ({
                    ...currentChild,
                    required: event.target.checked,
                  }))
                }
              />
              Required
            </label>
            <label className="inline-flex items-center gap-2 text-sm text-[#c7dcf3]">
              <Checkbox
                checked={child.isLocalizable}
                onChange={(event) =>
                  onUpdateChildField(parentId, child.id, (currentChild) => ({
                    ...currentChild,
                    isLocalizable: event.target.checked,
                  }))
                }
              />
              Localizable
            </label>
            {child.dataType === "area" ? (
              <label className="inline-flex items-center gap-2 text-sm text-[#c7dcf3]">
                <Checkbox
                  checked={child.display.trim() === "html-editor"}
                  onChange={(event) =>
                    onUpdateChildField(parentId, child.id, (currentChild) => ({
                      ...currentChild,
                      display: event.target.checked ? "html-editor" : "",
                    }))
                  }
                />
                Use HTML5 Editor
              </label>
            ) : null}
          </div>

          {child.dataType === "dropdown" ? (
            <div className="space-y-2 rounded-md border border-[#8ab4ff]/25 bg-[#0f1f36]/80 p-3">
              <div className="flex items-center justify-between">
                <Label>Choices</Label>
                <Button
                  variant="ghost"
                  size="sm"
                  type="button"
                  onClick={() => onAddChildChoice(parentId, child.id)}
                >
                  <Plus className="h-4 w-4" />
                  Choice
                </Button>
              </div>

              {child.choices.map((choice) => (
                <div
                  key={choice.id}
                  className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]"
                >
                  <Input
                    value={choice.value}
                    onChange={(event) =>
                      onUpdateChildChoice(
                        parentId,
                        child.id,
                        choice.id,
                        "value",
                        event.target.value,
                      )
                    }
                    placeholder="value"
                  />
                  <Input
                    value={choice.label}
                    onChange={(event) =>
                      onUpdateChildChoice(
                        parentId,
                        child.id,
                        choice.id,
                        "label",
                        event.target.value,
                      )
                    }
                    placeholder="label"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    type="button"
                    aria-label="Remove child choice"
                    onClick={() =>
                      onRemoveChildChoice(parentId, child.id, choice.id)
                    }
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
