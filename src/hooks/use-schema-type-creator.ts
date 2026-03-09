import { useMemo, useState } from "react";

import {
  type ChildField,
  type BuilderDataType,
  type BuilderField,
  type BuilderPrimitiveDataType,
  createChoice,
  createChildField,
  createField,
  createStarterFields,
  toFieldsFromSchemaInput,
  toSchemaOutput,
  toTypeOutput,
  validateFieldsAgainstLegacyRules,
} from "@/lib/generator";

const initialFields = createStarterFields();

export type CopyTarget = "schema" | "type" | null;

export type FieldSummary = {
  nestedCount: number;
  primitiveCount: number;
  childCount: number;
};

export function useSchemaTypeCreator() {
  const [widgetName, setWidgetName] = useState("Generated");
  const [fields, setFields] = useState<BuilderField[]>(initialFields);
  const [schemaOutput, setSchemaOutput] = useState(() =>
    toSchemaOutput(initialFields)
  );
  const [typeOutput, setTypeOutput] = useState(() =>
    toTypeOutput(initialFields, "Generated")
  );
  const [copiedTarget, setCopiedTarget] = useState<CopyTarget>(null);
  const [schemaImportError, setSchemaImportError] = useState<string | null>(null);
  const [generationError, setGenerationError] = useState<string | null>(null);

  const summary = useMemo<FieldSummary>(() => {
    const nestedCount = fields.filter(
      (field) => field.dataType === "nested"
    ).length;
    const primitiveCount = fields.length - nestedCount;
    const childCount = fields.reduce(
      (sum, field) => sum + field.children.length,
      0
    );

    return { nestedCount, primitiveCount, childCount };
  }, [fields]);

  function addRootField(dataType: BuilderDataType) {
    setGenerationError(null);
    setFields((previous) => [
      ...previous,
      createField({
        dataType,
        display: dataType === "area" ? "html-editor" : "",
        choices: dataType === "dropdown" ? [createChoice()] : [],
        children: dataType === "nested" ? [createChildField()] : [],
      }),
    ]);
  }

  function removeRootField(fieldId: string) {
    setGenerationError(null);
    setFields((previous) => previous.filter((field) => field.id !== fieldId));
  }

  function updateRootField(
    fieldId: string,
    updater: (field: BuilderField) => BuilderField
  ) {
    setGenerationError(null);
    setFields((previous) =>
      previous.map((field) => (field.id === fieldId ? updater(field) : field))
    );
  }

  function updateRootDataType(fieldId: string, dataType: BuilderDataType) {
    updateRootField(fieldId, (field) => {
      const nextField: BuilderField = {
        ...field,
        dataType,
      };

      if (dataType === "nested") {
        nextField.choices = [];
        nextField.display = "";
        nextField.children =
          nextField.children.length > 0
            ? nextField.children
            : [createChildField()];
      } else {
        nextField.multi = false;
        nextField.children = [];
      }

      if (dataType === "dropdown") {
        nextField.choices =
          nextField.choices.length > 0 ? nextField.choices : [createChoice()];
      } else {
        nextField.choices = [];
      }

      if (dataType === "area") {
        nextField.display = nextField.display.trim() || "html-editor";
      } else {
        nextField.display = "";
      }

      return nextField;
    });
  }

  function addRootChoice(fieldId: string) {
    updateRootField(fieldId, (field) => ({
      ...field,
      choices: [...field.choices, createChoice()],
    }));
  }

  function removeRootChoice(fieldId: string, choiceId: string) {
    updateRootField(fieldId, (field) => ({
      ...field,
      choices: field.choices.filter((choice) => choice.id !== choiceId),
    }));
  }

  function updateRootChoice(
    fieldId: string,
    choiceId: string,
    key: "label" | "value",
    value: string
  ) {
    updateRootField(fieldId, (field) => ({
      ...field,
      choices: field.choices.map((choice) =>
        choice.id === choiceId ? { ...choice, [key]: value } : choice
      ),
    }));
  }

  function addChildField(parentId: string) {
    updateRootField(parentId, (field) => ({
      ...field,
      children: [...field.children, createChildField()],
    }));
  }

  function removeChildField(parentId: string, childId: string) {
    updateRootField(parentId, (field) => ({
      ...field,
      children: field.children.filter((child) => child.id !== childId),
    }));
  }

  function updateChildField(
    parentId: string,
    childId: string,
    updater: (child: ChildField) => ChildField
  ) {
    updateRootField(parentId, (field) => ({
      ...field,
      children: field.children.map((child) =>
        child.id === childId ? updater(child) : child
      ),
    }));
  }

  function updateChildDataType(
    parentId: string,
    childId: string,
    dataType: BuilderPrimitiveDataType
  ) {
    updateChildField(parentId, childId, (child) => {
      const nextChild = {
        ...child,
        dataType,
      };

      if (dataType === "dropdown") {
        nextChild.choices =
          nextChild.choices.length > 0 ? nextChild.choices : [createChoice()];
      } else {
        nextChild.choices = [];
      }

      if (dataType === "area") {
        nextChild.display = nextChild.display.trim() || "html-editor";
      } else {
        nextChild.display = "";
      }

      return nextChild;
    });
  }

  function addChildChoice(parentId: string, childId: string) {
    updateChildField(parentId, childId, (child) => ({
      ...child,
      choices: [...child.choices, createChoice()],
    }));
  }

  function removeChildChoice(parentId: string, childId: string, choiceId: string) {
    updateChildField(parentId, childId, (child) => ({
      ...child,
      choices: child.choices.filter((choice) => choice.id !== choiceId),
    }));
  }

  function updateChildChoice(
    parentId: string,
    childId: string,
    choiceId: string,
    key: "label" | "value",
    value: string
  ) {
    updateChildField(parentId, childId, (child) => ({
      ...child,
      choices: child.choices.map((choice) =>
        choice.id === choiceId ? { ...choice, [key]: value } : choice
      ),
    }));
  }

  function generateOutput() {
    try {
      validateFieldsAgainstLegacyRules(fields);
      setSchemaOutput(toSchemaOutput(fields));
      setTypeOutput(toTypeOutput(fields, widgetName));
      setSchemaImportError(null);
      setGenerationError(null);
    } catch (error) {
      if (error instanceof Error) {
        setGenerationError(error.message);
        return;
      }

      setGenerationError("Schema validation failed.");
    }
  }

  function updateSchemaOutput(value: string) {
    setSchemaOutput(value);
    if (schemaImportError) {
      setSchemaImportError(null);
    }
  }

  function importSchemaFromOutput() {
    try {
      const importedFields = toFieldsFromSchemaInput(schemaOutput);
      validateFieldsAgainstLegacyRules(importedFields);
      const normalizedSchema = toSchemaOutput(importedFields);

      setFields(importedFields);
      setSchemaOutput(normalizedSchema);
      setTypeOutput(toTypeOutput(importedFields, widgetName));
      setSchemaImportError(null);
      setGenerationError(null);
    } catch (error) {
      if (error instanceof Error) {
        setSchemaImportError(error.message);
        return;
      }

      setSchemaImportError("Schema import failed.");
    }
  }

  async function copyOutput(target: Exclude<CopyTarget, null>, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTarget(target);
      window.setTimeout(() => setCopiedTarget(null), 1000);
    } catch {
      setCopiedTarget(null);
    }
  }

  return {
    widgetName,
    setWidgetName,
    fields,
    schemaOutput,
    schemaImportError,
    generationError,
    typeOutput,
    copiedTarget,
    summary,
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
    generateOutput,
    updateSchemaOutput,
    importSchemaFromOutput,
    copyOutput,
  };
}
