import { Plus } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { useSchemaTypeCreator } from "@/hooks/use-schema-type-creator";

import { RootFieldEditor } from "./root-field-editor";

type CreatorController = ReturnType<typeof useSchemaTypeCreator>;

type InteractionsPanelProps = {
  fields: CreatorController["fields"];
  addRootField: CreatorController["addRootField"];
  removeRootField: CreatorController["removeRootField"];
  updateRootField: CreatorController["updateRootField"];
  updateRootDataType: CreatorController["updateRootDataType"];
  addRootChoice: CreatorController["addRootChoice"];
  removeRootChoice: CreatorController["removeRootChoice"];
  updateRootChoice: CreatorController["updateRootChoice"];
  addChildField: CreatorController["addChildField"];
  removeChildField: CreatorController["removeChildField"];
  updateChildField: CreatorController["updateChildField"];
  updateChildDataType: CreatorController["updateChildDataType"];
  addChildChoice: CreatorController["addChildChoice"];
  removeChildChoice: CreatorController["removeChildChoice"];
  updateChildChoice: CreatorController["updateChildChoice"];
};

export function InteractionsPanel({
  fields,
  addRootField,
  removeRootField,
  updateRootField,
  updateRootDataType,
  addRootChoice,
  removeRootChoice,
  updateRootChoice,
  addChildField,
  removeChildField,
  updateChildField,
  updateChildDataType,
  addChildChoice,
  removeChildChoice,
  updateChildChoice,
}: InteractionsPanelProps) {
  const [collapsedRootIds, setCollapsedRootIds] = useState<Set<string>>(
    () => new Set(),
  );
  const [collapsedChildIds, setCollapsedChildIds] = useState<Set<string>>(
    () => new Set(),
  );

  const allRootIds = useMemo(() => fields.map((field) => field.id), [fields]);
  const allChildIds = useMemo(
    () => fields.flatMap((field) => field.children.map((child) => child.id)),
    [fields],
  );

  function toggleRootCollapsed(fieldId: string) {
    setCollapsedRootIds((previous) => {
      const next = new Set(previous);
      if (next.has(fieldId)) {
        next.delete(fieldId);
      } else {
        next.add(fieldId);
      }
      return next;
    });
  }

  function toggleChildCollapsed(childId: string) {
    setCollapsedChildIds((previous) => {
      const next = new Set(previous);
      if (next.has(childId)) {
        next.delete(childId);
      } else {
        next.add(childId);
      }
      return next;
    });
  }

  function collapseAll() {
    setCollapsedRootIds(new Set(allRootIds));
    setCollapsedChildIds(new Set(allChildIds));
  }

  function expandAll() {
    setCollapsedRootIds(new Set());
    setCollapsedChildIds(new Set());
  }

  return (
    <Card className="flex h-full min-h-[680px] flex-col">
      <CardHeader>
        <CardTitle>1. Interactions</CardTitle>
        <CardDescription>
          Add root fields and configure nested child fields to match your CMS
          widget structure.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1 space-y-4 overflow-y-auto">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              type="button"
              onClick={() => addRootField("nested")}
            >
              <Plus className="h-4 w-4" />
              Add Nested Field
            </Button>
            <Button
              variant="ghost"
              size="sm"
              type="button"
              onClick={() => addRootField("text")}
            >
              <Plus className="h-4 w-4" />
              Add Primitive Field
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              type="button"
              onClick={expandAll}
            >
              Expand all
            </Button>
            <Button
              variant="outline"
              size="sm"
              type="button"
              onClick={collapseAll}
            >
              Collapse all
            </Button>
          </div>
        </div>

        {fields.map((field, index) => (
          <RootFieldEditor
            key={field.id}
            field={field}
            index={index}
            collapsed={collapsedRootIds.has(field.id)}
            onToggleCollapsed={() => toggleRootCollapsed(field.id)}
            isChildCollapsed={(childId) => collapsedChildIds.has(childId)}
            onToggleChildCollapsed={toggleChildCollapsed}
            onRemoveRootField={removeRootField}
            onUpdateRootField={updateRootField}
            onUpdateRootDataType={updateRootDataType}
            onAddRootChoice={addRootChoice}
            onRemoveRootChoice={removeRootChoice}
            onUpdateRootChoice={updateRootChoice}
            onAddChildField={addChildField}
            onRemoveChildField={removeChildField}
            onUpdateChildField={updateChildField}
            onUpdateChildDataType={updateChildDataType}
            onAddChildChoice={addChildChoice}
            onRemoveChildChoice={removeChildChoice}
            onUpdateChildChoice={updateChildChoice}
          />
        ))}

        {fields.length === 0 ? (
          <div className="rounded-lg border border-dashed border-[#8ab4ff]/45 bg-[#10223b]/70 p-4">
            <p className="text-sm text-[#a8c0d8]">
              Add a field to start generating schema and type files.
            </p>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
