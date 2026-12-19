import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'dark'
type Size = 'sm' | 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary: 'bg-bordo text-white border-bordo hover:bg-bordo-deep hover:border-bordo-deep',
  secondary: 'bg-transparent text-lacivert border-lacivert hover:bg-info-wash',
  ghost: 'bg-transparent text-bordo border-transparent hover:bg-bordo-wash',
  dark: 'bg-antrasit text-white border-antrasit hover:bg-ink',
}

const sizes: Record<Size, string> = {
  sm: 'px-3 py-2 text-[11px]',
  md: 'px-5 py-3 text-xs',
  lg: 'px-7 py-3.5 text-[13px]',
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  className = '',
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size; icon?: ReactNode }) {
  return (
    <button
      type="button"
      {...rest}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-sm border font-mono leading-none font-medium tracking-[0.12em] uppercase transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-45 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {icon}
      {children}
    </button>
  )
}
