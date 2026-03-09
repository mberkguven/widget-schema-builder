"use client";

import { useSchemaTypeCreator } from "@/hooks/use-schema-type-creator";

import { CreatorHeader } from "./schema-type-creator/creator-header";
import { InteractionsPanel } from "./schema-type-creator/interactions-panel";
import { OutputPanel } from "./schema-type-creator/output-panel";

export function SchemaTypeCreator() {
  const creator = useSchemaTypeCreator();

  return (
    <main className="min-h-screen p-4 pb-8 md:p-8">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-5">
        <CreatorHeader
          widgetName={creator.widgetName}
          onWidgetNameChange={creator.setWidgetName}
          fieldCount={creator.fields.length}
          summary={creator.summary}
          onGenerate={creator.generateOutput}
          generationError={creator.generationError}
        />

        <div className="grid gap-4 lg:grid-cols-[1.18fr_1fr_1fr]">
          <InteractionsPanel
            fields={creator.fields}
            addRootField={creator.addRootField}
            removeRootField={creator.removeRootField}
            updateRootField={creator.updateRootField}
            updateRootDataType={creator.updateRootDataType}
            addRootChoice={creator.addRootChoice}
            removeRootChoice={creator.removeRootChoice}
            updateRootChoice={creator.updateRootChoice}
            addChildField={creator.addChildField}
            removeChildField={creator.removeChildField}
            updateChildField={creator.updateChildField}
            updateChildDataType={creator.updateChildDataType}
            addChildChoice={creator.addChildChoice}
            removeChildChoice={creator.removeChildChoice}
            updateChildChoice={creator.updateChildChoice}
          />

          <OutputPanel
            title="2. Generated Schema"
            description="Paste an existing schema, then click load."
            output={creator.schemaOutput}
            editable
            onOutputChange={creator.updateSchemaOutput}
            onLoadSchema={creator.importSchemaFromOutput}
            loadError={creator.schemaImportError}
            onCopy={() => creator.copyOutput("schema", creator.schemaOutput)}
            copied={creator.copiedTarget === "schema"}
          />

          <OutputPanel
            title="3. Generated Type"
            description="Copy directly to `type.ts`."
            output={creator.typeOutput}
            onCopy={() => creator.copyOutput("type", creator.typeOutput)}
            copied={creator.copiedTarget === "type"}
          />
        </div>
      </div>
    </main>
  );
}
