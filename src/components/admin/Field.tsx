type Props = {
  name: string;
  label: string;
  defaultValue?: string | number | null;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  rows?: number;
  help?: string;
  placeholder?: string;
  className?: string;
};

export default function Field({ name, label, defaultValue, type = "text", required, textarea, rows = 4, help, placeholder, className }: Props) {
  const id = `f-${name}`;
  return (
    <div className={className}>
      <label htmlFor={id} className="label">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {textarea ? (
        <textarea id={id} name={name} rows={rows} className="input" defaultValue={defaultValue ?? ""} required={required} placeholder={placeholder} />
      ) : (
        <input id={id} name={name} type={type} className="input" defaultValue={defaultValue ?? ""} required={required} placeholder={placeholder} />
      )}
      {help && <p className="mt-1 text-xs text-slate-500">{help}</p>}
    </div>
  );
}
