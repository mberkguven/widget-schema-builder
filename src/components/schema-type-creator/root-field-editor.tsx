import { ChevronDown, ChevronRight, Plus, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import {
  ROOT_DATA_TYPE_OPTIONS,
  type BuilderDataType,
  type BuilderField,
  type BuilderPrimitiveDataType,
  type ChildField,
} from "@/lib/generator";

import { ChildFieldEditor } from "./child-field-editor";

type RootFieldEditorProps = {
  field: BuilderField;
  index: number;
  collapsed: boolean;
  onToggleCollapsed: () => void;
  isChildCollapsed: (childId: string) => boolean;
  onToggleChildCollapsed: (childId: string) => void;
  onRemoveRootField: (fieldId: string) => void;
  onUpdateRootField: (
    fieldId: string,
    updater: (field: BuilderField) => BuilderField,
  ) => void;
  onUpdateRootDataType: (fieldId: string, dataType: BuilderDataType) => void;
  onAddRootChoice: (fieldId: string) => void;
  onRemoveRootChoice: (fieldId: string, choiceId: string) => void;
  onUpdateRootChoice: (
    fieldId: string,
    choiceId: string,
    key: "label" | "value",
    value: string,
  ) => void;
  onAddChildField: (parentId: string) => void;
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

export function RootFieldEditor({
  field,
  index,
  collapsed,
  onToggleCollapsed,
  isChildCollapsed,
  onToggleChildCollapsed,
  onRemoveRootField,
  onUpdateRootField,
  onUpdateRootDataType,
  onAddRootChoice,
  onRemoveRootChoice,
  onUpdateRootChoice,
  onAddChildField,
  onRemoveChildField,
  onUpdateChildField,
  onUpdateChildDataType,
  onAddChildChoice,
  onRemoveChildChoice,
  onUpdateChildChoice,
}: RootFieldEditorProps) {
  return (
    <div className="space-y-4 rounded-xl border border-[#8ab4ff]/30 bg-[#10213a]/70 p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            type="button"
            aria-label={collapsed ? "Expand field" : "Collapse field"}
            aria-expanded={!collapsed}
            onClick={onToggleCollapsed}
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </Button>
          <Badge>Field {index + 1}</Badge>
          <Badge className="bg-[#204c7f]/70 text-[#d9edff]">
            {field.dataType}
          </Badge>
          {field.key.trim() ? (
            <span className="text-xs text-[#9bb5cd]">{field.key.trim()}</span>
          ) : null}
        </div>
        <Button
          variant="destructive"
          size="icon"
          type="button"
          aria-label="Remove field"
          onClick={() => onRemoveRootField(field.id)}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>

      {collapsed ? null : (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor={`root-key-${field.id}`}>Key</Label>
              <Input
                id={`root-key-${field.id}`}
                value={field.key}
                onChange={(event) =>
                  onUpdateRootField(field.id, (currentField) => ({
                    ...currentField,
                    key: event.target.value,
                  }))
                }
                placeholder="title_area"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`root-label-${field.id}`}>Label</Label>
              <Input
                id={`root-label-${field.id}`}
                value={field.label}
                onChange={(event) =>
                  onUpdateRootField(field.id, (currentField) => ({
                    ...currentField,
                    label: event.target.value,
                  }))
                }
                placeholder="Title Area"
              />
            </div>
          </div>

          <div className="grid gap-3">
            <div className="space-y-2">
              <Label htmlFor={`root-type-${field.id}`}>Data Type</Label>
              <Select
                id={`root-type-${field.id}`}
                value={field.dataType}
                options={ROOT_DATA_TYPE_OPTIONS}
                onChange={(event) =>
                  onUpdateRootDataType(
                    field.id,
                    event.target.value as BuilderDataType,
                  )
                }
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2 text-sm text-[#c7dcf3]">
              <Checkbox
                checked={field.required}
                onChange={(event) =>
                  onUpdateRootField(field.id, (currentField) => ({
                    ...currentField,
                    required: event.target.checked,
                  }))
                }
              />
              Required
            </label>
            <label className="inline-flex items-center gap-2 text-sm text-[#c7dcf3]">
              <Checkbox
                checked={field.isLocalizable}
                onChange={(event) =>
                  onUpdateRootField(field.id, (currentField) => ({
                    ...currentField,
                    isLocalizable: event.target.checked,
                  }))
                }
              />
              Localizable
            </label>
            {field.dataType === "nested" ? (
              <label className="inline-flex items-center gap-2 text-sm text-[#c7dcf3]">
                <Checkbox
                  checked={field.multi}
                  onChange={(event) =>
                    onUpdateRootField(field.id, (currentField) => ({
                      ...currentField,
                      multi: event.target.checked,
                    }))
                  }
                />
                Multi
              </label>
            ) : null}
            {field.dataType === "area" ? (
              <label className="inline-flex items-center gap-2 text-sm text-[#c7dcf3]">
                <Checkbox
                  checked={field.display.trim() === "html-editor"}
                  onChange={(event) =>
                    onUpdateRootField(field.id, (currentField) => ({
                      ...currentField,
                      display: event.target.checked ? "html-editor" : "",
                    }))
                  }
                />
                Use HTML5 Editor
              </label>
            ) : null}
          </div>

          {field.dataType === "dropdown" ? (
            <div className="space-y-2 rounded-lg border border-[#8ab4ff]/25 bg-[#0f1f36]/80 p-3">
              <div className="flex items-center justify-between">
                <Label>Choices</Label>
                <Button
                  variant="ghost"
                  size="sm"
                  type="button"
                  onClick={() => onAddRootChoice(field.id)}
                >
                  <Plus className="h-4 w-4" />
                  Choice
                </Button>
              </div>

              {field.choices.map((choice) => (
                <div
                  key={choice.id}
                  className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]"
                >
                  <Input
                    value={choice.value}
                    onChange={(event) =>
                      onUpdateRootChoice(
                        field.id,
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
                      onUpdateRootChoice(
                        field.id,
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
                    aria-label="Remove choice"
                    onClick={() => onRemoveRootChoice(field.id, choice.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          ) : null}

          {field.dataType === "nested" ? (
            <div className="space-y-3 rounded-lg border border-[#8ab4ff]/25 bg-[#0f1f36]/80 p-3">
              <div className="flex items-center justify-between">
                <Label>Nested Schema Fields</Label>
                <Button
                  variant="ghost"
                  size="sm"
                  type="button"
                  onClick={() => onAddChildField(field.id)}
                >
                  <Plus className="h-4 w-4" />
                  Child Field
                </Button>
              </div>

              {field.children.map((child, childIndex) => (
                <ChildFieldEditor
                  key={child.id}
                  parentId={field.id}
                  child={child}
                  childIndex={childIndex}
                  collapsed={isChildCollapsed(child.id)}
                  onToggleCollapsed={() => onToggleChildCollapsed(child.id)}
                  onRemoveChildField={onRemoveChildField}
                  onUpdateChildField={onUpdateChildField}
                  onUpdateChildDataType={onUpdateChildDataType}
                  onAddChildChoice={onAddChildChoice}
                  onRemoveChildChoice={onRemoveChildChoice}
                  onUpdateChildChoice={onUpdateChildChoice}
                />
              ))}
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
