import { Field } from "@/components/panel/product-editor-shared-field";
import { inputClass } from "@/components/panel/product-editor-shared-constants";

export function MoneyField({
  label,
  name,
  value,
  onValue,
  readOnly = false,
  title,
}: {
  label: string;
  name: string;
  value: string;
  onValue: (value: string) => void;
  readOnly?: boolean;
  title: string;
}) {
  return (
    <Field label={label} htmlFor={name}>
      <input
        id={name}
        name={name}
        title={title}
        inputMode="numeric"
        required
        readOnly={readOnly}
        value={value}
        onChange={(event) => onValue(event.target.value)}
        className={readOnly ? `${inputClass} bg-subtle` : inputClass}
      />
    </Field>
  );
}
