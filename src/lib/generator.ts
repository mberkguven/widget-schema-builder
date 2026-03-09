export type BuilderDataType =
  | "text"
  | "area"
  | "image"
  | "file"
  | "dropdown"
  | "nested";

export type BuilderPrimitiveDataType = Exclude<BuilderDataType, "nested">;

export type Choice = {
  id: string;
  value: string;
  label: string;
};

export type ChildField = {
  id: string;
  key: string;
  label: string;
  dataType: BuilderPrimitiveDataType;
  required: boolean;
  isLocalizable: boolean;
  display: string;
  choices: Choice[];
};

export type BuilderField = {
  id: string;
  key: string;
  label: string;
  dataType: BuilderDataType;
  required: boolean;
  isLocalizable: boolean;
  multi: boolean;
  display: string;
  choices: Choice[];
  children: ChildField[];
};

type SchemaChoice = {
  value: string;
  label: string;
};

type SchemaNode = {
  key: string;
  label: string;
  required: boolean;
  data_type: BuilderDataType | BuilderPrimitiveDataType;
  is_localizable: boolean;
  display?: string;
  multi?: boolean;
  schema?: Record<string, SchemaNode>;
  choices?: SchemaChoice[];
};

const identifierPattern = /^[A-Za-z_$][A-Za-z0-9_$]*$/;

function createId() {
  return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function createChoice(): Choice {
  return {
    id: createId(),
    value: "",
    label: "",
  };
}

export function createChildField(
  overrides: Partial<ChildField> = {}
): ChildField {
  return {
    id: createId(),
    key: "",
    label: "",
    dataType: "text",
    required: true,
    isLocalizable: true,
    display: "",
    choices: [],
    ...overrides,
  };
}

export function createField(overrides: Partial<BuilderField> = {}): BuilderField {
  return {
    id: createId(),
    key: "",
    label: "",
    dataType: "text",
    required: true,
    isLocalizable: true,
    multi: false,
    display: "",
    choices: [],
    children: [],
    ...overrides,
  };
}

export function createStarterFields(): BuilderField[] {
  return [
    createField({
      id: "starter_content_root",
      key: "content",
      label: "Content",
      dataType: "nested",
      required: false,
      isLocalizable: true,
      children: [
        createChildField({
          id: "starter_content_title_child",
          key: "title",
          label: "Title",
          dataType: "text",
          required: false,
          isLocalizable: true,
        }),
        createChildField({
          id: "starter_content_text_area_child",
          key: "text_area",
          label: "Text Area",
          dataType: "area",
          required: false,
          isLocalizable: true,
          display: "html-editor",
        }),
      ],
    }),
  ];
}

export const ROOT_DATA_TYPE_OPTIONS: { label: string; value: BuilderDataType }[] = [
  { label: "Text", value: "text" },
  { label: "Area", value: "area" },
  { label: "Image", value: "image" },
  { label: "Dropdown", value: "dropdown" },
  { label: "Nested", value: "nested" },
];

export const CHILD_DATA_TYPE_OPTIONS: {
  label: string;
  value: BuilderPrimitiveDataType;
}[] = [
  { label: "Text", value: "text" },
  { label: "Area", value: "area" },
  { label: "Image", value: "image" },
  { label: "Dropdown", value: "dropdown" },
];

const LEGACY_SUPPORTED_DATA_TYPES = new Set<BuilderDataType>([
  "text",
  "area",
  "image",
  "dropdown",
  "nested",
]);

const LEGACY_SUPPORTED_CHILD_DATA_TYPES = new Set<BuilderPrimitiveDataType>([
  "text",
  "area",
  "image",
  "dropdown",
]);

const LEGACY_SUPPORTED_DISPLAY_VALUES = new Set([
  "html-editor",
  "date_picker",
  "color_picker",
]);

export function normalizeKey(key: string, fallback: string): string {
  const trimmed = key.trim();
  const normalized = trimmed
    .replace(/\s+/g, "_")
    .replace(/[^A-Za-z0-9_$]/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_+|_+$/g, "");

  if (!normalized) {
    return fallback;
  }

  if (/^\d/.test(normalized)) {
    return `field_${normalized}`;
  }

  return normalized;
}

function labelFromKey(key: string): string {
  const cleaned = key
    .replace(/[_-]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .trim();

  if (!cleaned) {
    return "Field";
  }

  return cleaned
    .split(/\s+/)
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(" ");
}

function quoteTypeLiteral(value: string): string {
  return `'${value.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
}

function toPropertyName(value: string): string {
  return identifierPattern.test(value) ? value : quoteTypeLiteral(value);
}

function toPascalCase(value: string): string {
  const words = value
    .replace(/[_-]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (!words.length) {
    return "Generated";
  }

  return words
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join("");
}

function isMediaType(type: BuilderDataType | BuilderPrimitiveDataType) {
  return type === "image" || type === "file";
}

function dropdownType(choices: Choice[]): string {
  const normalizedChoices = choices
    .map((choice) => choice.value.trim())
    .filter(Boolean);

  if (!normalizedChoices.length) {
    return "string";
  }

  const uniqueChoices = Array.from(new Set(normalizedChoices));

  return uniqueChoices.map(quoteTypeLiteral).join(" | ");
}

function baseTypeForField(
  field: Pick<BuilderField, "dataType" | "choices"> | Pick<ChildField, "dataType" | "choices">
): string {
  if (field.dataType === "dropdown") {
    return dropdownType(field.choices);
  }

  return "string";
}

function buildChildSchema(
  child: ChildField,
  fallbackKey: string
): { key: string; node: SchemaNode } {
  const key = normalizeKey(child.key, fallbackKey);
  const node: SchemaNode = {
    key,
    label: child.label.trim() || labelFromKey(key),
    required: child.required,
    data_type: child.dataType,
    is_localizable: child.isLocalizable,
  };

  if (child.display.trim()) {
    node.display = child.display.trim();
  }

  if (child.dataType === "dropdown") {
    const choices = child.choices
      .map((choice) => ({
        value: choice.value.trim(),
        label: choice.label.trim() || choice.value.trim(),
      }))
      .filter((choice) => Boolean(choice.value));

    if (choices.length) {
      node.choices = choices;
    }
  }

  return { key, node };
}

function buildRootSchema(
  field: BuilderField,
  fallbackKey: string
): { key: string; node: SchemaNode } {
  const key = normalizeKey(field.key, fallbackKey);
  const node: SchemaNode = {
    key,
    label: field.label.trim() || labelFromKey(key),
    required: field.required,
    data_type: field.dataType,
    is_localizable: field.isLocalizable,
  };

  if (field.display.trim()) {
    node.display = field.display.trim();
  }

  if (field.dataType === "dropdown") {
    const choices = field.choices
      .map((choice) => ({
        value: choice.value.trim(),
        label: choice.label.trim() || choice.value.trim(),
      }))
      .filter((choice) => Boolean(choice.value));

    if (choices.length) {
      node.choices = choices;
    }
  }

  if (field.dataType === "nested") {
    const schema: Record<string, SchemaNode> = {};

    field.children.forEach((child, index) => {
      const childSchema = buildChildSchema(child, `field_${index + 1}`);
      schema[childSchema.key] = childSchema.node;
    });

    node.schema = schema;

    if (field.multi) {
      node.multi = true;
    }
  }

  return { key, node };
}

export function toSchemaOutput(fields: BuilderField[]): string {
  const result: Record<string, SchemaNode> = {};

  fields.forEach((field, index) => {
    const rootSchema = buildRootSchema(field, `field_${index + 1}`);
    result[rootSchema.key] = rootSchema.node;
  });

  return JSON.stringify(result, null, 2);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function parseChoiceList(value: unknown, path: string): Choice[] {
  if (value == null) {
    return [];
  }

  if (!Array.isArray(value)) {
    throw new Error(`${path} must be an array.`);
  }

  return value.flatMap((item, index) => {
    if (!isRecord(item)) {
      throw new Error(`${path}[${index}] must be an object.`);
    }

    const choiceValue = readTrimmedString(item.value);
    if (!choiceValue) {
      return [];
    }

    const choiceLabel = readTrimmedString(item.label) || choiceValue;

    return [{ ...createChoice(), value: choiceValue, label: choiceLabel }];
  });
}

function parseChildFieldFromSchema(
  node: unknown,
  fallbackKey: string,
  path: string
): ChildField {
  if (!isRecord(node)) {
    throw new Error(`${path} must be an object.`);
  }

  const dataTypeValue = readTrimmedString(node.data_type) || "text";
  if (dataTypeValue === "nested") {
    throw new Error(`${path}.data_type cannot be "nested" for child fields.`);
  }

  if (!CHILD_DATA_TYPE_OPTIONS.some((option) => option.value === dataTypeValue)) {
    throw new Error(`${path}.data_type "${dataTypeValue}" is not supported.`);
  }

  const dataType = dataTypeValue as BuilderPrimitiveDataType;
  const key = readTrimmedString(node.key) || fallbackKey;

  return createChildField({
    key,
    label: readTrimmedString(node.label) || labelFromKey(key),
    dataType,
    required: typeof node.required === "boolean" ? node.required : true,
    isLocalizable:
      typeof node.is_localizable === "boolean" ? node.is_localizable : true,
    display: dataType === "area" ? readTrimmedString(node.display) : "",
    choices:
      dataType === "dropdown"
        ? parseChoiceList(node.choices, `${path}.choices`)
        : [],
  });
}

function parseRootFieldFromSchema(
  node: unknown,
  fallbackKey: string,
  path: string
): BuilderField {
  if (!isRecord(node)) {
    throw new Error(`${path} must be an object.`);
  }

  const dataTypeValue = readTrimmedString(node.data_type) || "text";
  if (!ROOT_DATA_TYPE_OPTIONS.some((option) => option.value === dataTypeValue)) {
    throw new Error(`${path}.data_type "${dataTypeValue}" is not supported.`);
  }

  const dataType = dataTypeValue as BuilderDataType;
  const key = readTrimmedString(node.key) || fallbackKey;

  const field = createField({
    key,
    label: readTrimmedString(node.label) || labelFromKey(key),
    dataType,
    required: typeof node.required === "boolean" ? node.required : true,
    isLocalizable:
      typeof node.is_localizable === "boolean" ? node.is_localizable : true,
    multi: dataType === "nested" && typeof node.multi === "boolean" ? node.multi : false,
    display: dataType === "area" ? readTrimmedString(node.display) : "",
    choices:
      dataType === "dropdown"
        ? parseChoiceList(node.choices, `${path}.choices`)
        : [],
    children: [],
  });

  if (dataType !== "nested") {
    return field;
  }

  if (node.schema != null && !isRecord(node.schema)) {
    throw new Error(`${path}.schema must be an object.`);
  }

  const rawChildren = isRecord(node.schema) ? node.schema : {};
  field.children = Object.entries(rawChildren).map(([childKey, childNode], index) =>
    parseChildFieldFromSchema(
      childNode,
      childKey || `field_${index + 1}`,
      `${path}.schema.${childKey || index + 1}`
    )
  );

  if (!field.children.length) {
    field.children = [createChildField()];
  }

  return field;
}

export function toFieldsFromSchemaInput(schemaInput: string): BuilderField[] {
  let parsedSchema: unknown;

  try {
    parsedSchema = JSON.parse(schemaInput);
  } catch {
    throw new Error("Schema must be valid JSON.");
  }

  if (!isRecord(parsedSchema)) {
    throw new Error("Schema root must be a JSON object.");
  }

  return Object.entries(parsedSchema).map(([key, node], index) =>
    parseRootFieldFromSchema(
      node,
      key || `field_${index + 1}`,
      `schema.${key || index + 1}`
    )
  );
}

function countSerializableChoices(choices: Choice[]): number {
  return choices.filter((choice) => choice.value.trim().length > 0).length;
}

function validateDisplayCompatibility(
  dataType: BuilderDataType | BuilderPrimitiveDataType,
  display: string,
  path: string
) {
  const trimmedDisplay = display.trim();
  if (!trimmedDisplay) {
    return;
  }

  if (!LEGACY_SUPPORTED_DISPLAY_VALUES.has(trimmedDisplay)) {
    throw new Error(
      `${path}: display "${trimmedDisplay}" is not supported by akinon-schema-validator.`
    );
  }

  if (trimmedDisplay === "html-editor" && dataType !== "area") {
    throw new Error(`${path}: display "html-editor" requires data_type "area".`);
  }

  if (
    (trimmedDisplay === "date_picker" || trimmedDisplay === "color_picker") &&
    dataType !== "text"
  ) {
    throw new Error(
      `${path}: display "${trimmedDisplay}" requires data_type "text".`
    );
  }
}

function validateDropdownChoices(choices: Choice[], path: string) {
  if (countSerializableChoices(choices) < 2) {
    throw new Error(
      `${path}: dropdown requires at least 2 choices with non-empty values.`
    );
  }
}

export function validateFieldsAgainstLegacyRules(fields: BuilderField[]) {
  if (!fields.length) {
    throw new Error(
      "Schema must contain at least one root field for akinon-schema-validator compatibility."
    );
  }

  fields.forEach((field, fieldIndex) => {
    const fieldPath = `Field ${fieldIndex + 1}`;

    if (!LEGACY_SUPPORTED_DATA_TYPES.has(field.dataType)) {
      throw new Error(
        `${fieldPath}: data_type "${field.dataType}" is not supported by akinon-schema-validator.`
      );
    }

    validateDisplayCompatibility(field.dataType, field.display, fieldPath);

    if (field.dataType === "dropdown") {
      validateDropdownChoices(field.choices, fieldPath);
    }

    if (field.dataType !== "nested") {
      return;
    }

    if (!field.children.length) {
      throw new Error(`${fieldPath}: nested fields must include at least one child.`);
    }

    field.children.forEach((child, childIndex) => {
      const childPath = `${fieldPath} > Child ${childIndex + 1}`;

      if (!LEGACY_SUPPORTED_CHILD_DATA_TYPES.has(child.dataType)) {
        throw new Error(
          `${childPath}: data_type "${child.dataType}" is not supported by akinon-schema-validator.`
        );
      }

      validateDisplayCompatibility(child.dataType, child.display, childPath);

      if (child.dataType === "dropdown") {
        validateDropdownChoices(child.choices, childPath);
      }
    });
  });
}

export function toTypeOutput(fields: BuilderField[], widgetName: string): string {
  const normalizedWidgetName = toPascalCase(widgetName.trim() || "Generated");
  const widgetTypeName = normalizedWidgetName.endsWith("WidgetType")
    ? normalizedWidgetName
    : `${normalizedWidgetName}WidgetType`;

  const nestedTypeBlocks: string[] = [];
  const nestedTypeNameByFieldId = new Map<string, string>();
  const usedTypeNames = new Set<string>();

  fields.forEach((field, index) => {
    if (field.dataType !== "nested") {
      return;
    }

    const key = normalizeKey(field.key, `field_${index + 1}`);
    const candidate = `${toPascalCase(key)}${field.multi ? "Item" : "Field"}`;
    let name = candidate;
    let counter = 2;

    while (usedTypeNames.has(name)) {
      name = `${candidate}${counter}`;
      counter += 1;
    }

    usedTypeNames.add(name);
    nestedTypeNameByFieldId.set(field.id, name);

    const valueChildren = field.children.filter(
      (child) => !isMediaType(child.dataType)
    );
    const mediaChildren = field.children.filter((child) =>
      isMediaType(child.dataType)
    );

    const lines: string[] = [];
    lines.push(`type ${name} = {`);

    if (valueChildren.length) {
      lines.push("  value: {");
      valueChildren.forEach((child, childIndex) => {
        const childKey = normalizeKey(child.key, `field_${childIndex + 1}`);
        const optional = child.required ? "" : "?";
        lines.push(
          `    ${toPropertyName(childKey)}${optional}: ${baseTypeForField(child)};`
        );
      });
      lines.push("  };");
    } else {
      lines.push("  value: Record<string, never>;");
    }

    if (mediaChildren.length) {
      lines.push("  kwargs: {");
      lines.push("    value: {");
      mediaChildren.forEach((child, childIndex) => {
        const childKey = normalizeKey(child.key, `file_${childIndex + 1}`);
        const optional = child.required ? "" : "?";
        lines.push(`      ${toPropertyName(childKey)}${optional}: { url: string };`);
      });
      lines.push("    };");
      lines.push("  };");
    }

    lines.push("};");
    nestedTypeBlocks.push(lines.join("\n"));
  });

  const attributeLines: string[] = [];

  fields.forEach((field, index) => {
    const key = normalizeKey(field.key, `field_${index + 1}`);
    const optional = field.required ? "" : "?";

    if (field.dataType === "nested") {
      const nestedTypeName =
        nestedTypeNameByFieldId.get(field.id) || `${toPascalCase(key)}Field`;
      const valueType = field.multi ? `${nestedTypeName}[]` : nestedTypeName;
      attributeLines.push(`      ${toPropertyName(key)}${optional}: ${valueType};`);
      return;
    }

    if (isMediaType(field.dataType)) {
      attributeLines.push(
        `      ${toPropertyName(
          key
        )}${optional}: { kwargs: { value: { ${toPropertyName(
          key
        )}: { url: string } } } };`
      );
      return;
    }

    attributeLines.push(
      `      ${toPropertyName(key)}${optional}: { value: ${baseTypeForField(field)} };`
    );
  });

  const attributeBlock =
    attributeLines.length > 0
      ? attributeLines.join("\n")
      : "      // Add generated fields here";

  const parts: string[] = [];

  if (nestedTypeBlocks.length) {
    parts.push(nestedTypeBlocks.join("\n\n"));
  }

  parts.push(`export type ${widgetTypeName} = {`);
  parts.push("  data: {");
  parts.push("    slug: string;");
  parts.push("    attributes: {");
  parts.push(attributeBlock);
  parts.push("    };");
  parts.push("  };");
  parts.push("};");

  return parts.join("\n");
}
