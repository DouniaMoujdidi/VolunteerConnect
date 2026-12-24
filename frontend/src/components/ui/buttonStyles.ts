export type ButtonVariant = 'primary' | 'secondary'
export type ButtonSize = 'sm' | 'md'

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-[#1a7ad9] text-white hover:bg-[#1568b8]',
  secondary: 'border border-[#daeaf3] bg-white text-[#1a7ad9] hover:bg-[#eff9fd]',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
}

export function buttonClasses(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'sm',
  className = '',
): string {
  return `inline-flex items-center justify-center rounded-lg font-semibold transition ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim()
}
