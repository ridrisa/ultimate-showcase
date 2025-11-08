import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-95 transform',
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground shadow hover:bg-primary/90 active:bg-primary/80',
        destructive:
          'bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90 active:bg-destructive/80',
        outline:
          'border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground active:bg-accent/80',
        secondary:
          'bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80 active:bg-secondary/70',
        ghost:
          'hover:bg-accent hover:text-accent-foreground active:bg-accent/50',
        link:
          'text-primary underline-offset-4 hover:underline active:opacity-80',
        success:
          'bg-green-600 text-white shadow-sm hover:bg-green-700 active:bg-green-800',
        warning:
          'bg-yellow-600 text-white shadow-sm hover:bg-yellow-700 active:bg-yellow-800',
      },
      size: {
        default: 'h-9 px-4 py-2',
        sm: 'h-8 rounded-md px-3 text-xs',
        lg: 'h-10 rounded-md px-8',
        icon: 'h-9 w-9',
        xs: 'h-6 px-2 text-xs',
      },
      loading: {
        true: 'relative text-transparent pointer-events-none',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean
  loadingText?: string
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, loadingText, children, disabled, onClick, ...props }, ref) => {
    const [isClicking, setIsClicking] = React.useState(false)

    const handleClick = React.useCallback(
      (e: React.MouseEvent<HTMLButtonElement>) => {
        if (loading || disabled) return

        // Visual feedback
        setIsClicking(true)
        setTimeout(() => setIsClicking(false), 150)

        // Call original onClick
        onClick?.(e)
      },
      [onClick, loading, disabled]
    )

    return (
      <button
        className={cn(
          buttonVariants({ variant, size, loading, className }),
          isClicking && 'ring-2 ring-ring ring-offset-2',
          'relative overflow-hidden'
        )}
        ref={ref}
        disabled={disabled || loading}
        onClick={handleClick}
        {...props}
      >
        {/* Ripple effect on click */}
        {isClicking && (
          <span
            className="absolute inset-0 animate-in fade-in duration-150"
            style={{
              background: 'radial-gradient(circle, rgba(255,255,255,0.5) 10%, transparent 10%)',
              backgroundSize: '100%',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
            }}
          />
        )}

        {/* Loading spinner overlay */}
        {loading && (
          <span className="absolute inset-0 flex items-center justify-center">
            <Loader2 className="h-4 w-4 animate-spin" />
          </span>
        )}

        {/* Button content */}
        <span className={cn(loading && 'opacity-0')}>
          {loading && loadingText ? loadingText : children}
        </span>
      </button>
    )
  }
)

Button.displayName = 'Button'

export { Button, buttonVariants }