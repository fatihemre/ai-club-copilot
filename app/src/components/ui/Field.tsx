import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { useId } from 'react'

const control =
  'w-full rounded-md border border-field/60 bg-white px-3.5 py-2.5 text-[15px] text-ink placeholder:text-silver transition-colors focus:border-bordo focus:outline-none focus:ring-2 focus:ring-bordo/15'

type FieldProps = { label: string; hint?: ReactNode; required?: boolean }

function Wrap({ id, label, hint, required, children }: FieldProps & { id: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px] font-medium text-ink">
        {label}
        {required && <span className="ml-0.5 text-bordo">*</span>}
      </label>
      {children}
      {hint && <p className="text-xs text-muted">{hint}</p>}
    </div>
  )
}

export function TextField({ label, hint, required, ...rest }: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId()
  return (
    <Wrap id={id} label={label} hint={hint} required={required}>
      <input id={id} required={required} {...rest} className={control} />
    </Wrap>
  )
}

export function TextArea({ label, hint, required, ...rest }: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId()
  return (
    <Wrap id={id} label={label} hint={hint} required={required}>
      <textarea id={id} required={required} rows={5} {...rest} className={`${control} resize-y leading-relaxed`} />
    </Wrap>
  )
}

export function SelectField({
  label,
  hint,
  required,
  options,
  ...rest
}: FieldProps & SelectHTMLAttributes<HTMLSelectElement> & { options: readonly string[] }) {
  const id = useId()
  return (
    <Wrap id={id} label={label} hint={hint} required={required}>
      <select id={id} required={required} {...rest} className={`${control} cursor-pointer`}>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </Wrap>
  )
}
