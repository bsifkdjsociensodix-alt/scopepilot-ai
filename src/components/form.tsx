"use client";

import { useId, useState } from "react";
import type { ReactNode } from "react";
import { IconPlus, IconTrash } from "./icons";

type BaseProps = {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
};

export function TextField({
  label,
  hint,
  error,
  required,
  value,
  onChange,
  placeholder,
  type = "text",
  min,
  max,
  step,
  inputMode,
  autoComplete,
}: BaseProps & {
  value: string | number;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: "text" | "email" | "number" | "date" | "url";
  min?: number;
  max?: number;
  step?: number;
  inputMode?: "text" | "decimal" | "numeric" | "email";
  autoComplete?: string;
}) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div>
      <label className="field-label" htmlFor={id}>
        {label}
        {required ? <span className="ml-1 text-danger" aria-hidden="true">*</span> : null}
      </label>
      <input
        id={id}
        className="input"
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        min={min}
        max={max}
        step={step}
        inputMode={inputMode}
        autoComplete={autoComplete}
        required={required}
        aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
        aria-invalid={error ? true : undefined}
      />
      {hint ? <p className="field-hint" id={hintId}>{hint}</p> : null}
      {error ? (
        <p className="mt-1.5 text-xs text-danger" id={errorId}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TextArea({
  label,
  hint,
  error,
  required,
  value,
  onChange,
  rows = 3,
  placeholder,
}: BaseProps & {
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  const id = useId();
  return (
    <div>
      <label className="field-label" htmlFor={id}>
        {label}
        {required ? <span className="ml-1 text-danger" aria-hidden="true">*</span> : null}
      </label>
      <textarea
        id={id}
        className="input resize-y"
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        aria-describedby={hint ? `${id}-hint` : undefined}
      />
      {hint ? <p className="field-hint" id={`${id}-hint`}>{hint}</p> : null}
      {error ? <p className="mt-1.5 text-xs text-danger">{error}</p> : null}
    </div>
  );
}

export function SelectField({
  label,
  hint,
  value,
  onChange,
  options,
  id: providedId,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  id?: string;
}) {
  const generated = useId();
  const id = providedId ?? generated;
  return (
    <div>
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        className="input bg-white"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {hint ? <p className="field-hint">{hint}</p> : null}
    </div>
  );
}

export function ListEditor({
  label,
  hint,
  error,
  items,
  onChange,
  placeholder,
  addLabel = "Add item",
  emptyNote,
}: {
  label: string;
  hint?: string;
  error?: string;
  items: string[];
  onChange: (items: string[]) => void;
  placeholder: string;
  addLabel?: string;
  emptyNote?: string;
}) {
  const [draft, setDraft] = useState("");
  const id = useId();

  function add() {
    const value = draft.trim();
    if (!value || items.includes(value)) return;
    onChange([...items, value]);
    setDraft("");
  }

  return (
    <div>
      <span className="field-label" id={`${id}-label`}>{label}</span>
      <ul className="mb-2 space-y-1.5" aria-labelledby={`${id}-label`}>
        {items.length === 0 ? (
          <li className="rounded-md border border-dashed border-line px-3 py-2.5 text-xs text-text-faint">
            {emptyNote ?? "Nothing added yet."}
          </li>
        ) : null}
        {items.map((item, index) => (
          <li
            key={`${item}-${index}`}
            className="flex items-start justify-between gap-3 rounded-md border border-line bg-white px-3 py-2 text-[13px]"
          >
            <span className="leading-5">{item}</span>
            <button
              type="button"
              onClick={() => onChange(items.filter((_, i) => i !== index))}
              className="mt-0.5 shrink-0 rounded p-1 text-text-faint hover:bg-surface-sunken hover:text-danger"
              aria-label={`Remove ${item}`}
            >
              <IconTrash className="h-3.5 w-3.5" />
            </button>
          </li>
        ))}
      </ul>
      <div className="flex gap-2">
        <input
          className="input"
          value={draft}
          placeholder={placeholder}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }}
          aria-labelledby={`${id}-label`}
        />
        <button type="button" onClick={add} className="btn btn-ghost shrink-0">
          <IconPlus />
          {addLabel}
        </button>
      </div>
      {hint ? <p className="field-hint">{hint}</p> : null}
      {error ? (
        <p role="alert" className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <fieldset className="rounded-card border border-line bg-surface p-5 sm:p-6">
      <legend className="px-1 text-[15px] font-semibold">{title}</legend>
      {description ? (
        <p className="-mt-1 mb-4 mt-1 text-[13px] leading-6 text-text-muted">{description}</p>
      ) : (
        <div className="mb-4" />
      )}
      <div className="space-y-4">{children}</div>
    </fieldset>
  );
}
