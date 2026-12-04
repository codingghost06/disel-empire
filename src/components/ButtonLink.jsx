import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 font-bold text-base transition-colors focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-amber'
const variants = {
  primary: 'bg-amber text-charcoal hover:brightness-95',
  secondary: 'border-2 border-white text-white hover:bg-white hover:text-navy',
  dark: 'bg-charcoal text-white hover:bg-navy',
  light: 'border-2 border-navy text-navy hover:bg-navy hover:text-white',
}

const MotionLink = motion.create(Link)
const MotionAnchor = motion.a

// A button that works as an internal route (to=) or an external link (href=).
// External links open in a new tab only when `newTab` is set.
export default function ButtonLink({ to, href, variant = 'primary', className = '', children, newTab = false, ...rest }) {
  const reduce = useReducedMotion()
  const classes = `${base} ${variants[variant]} ${className}`
  const feedback = reduce ? undefined : { scale: 0.97 }
  if (to) {
    return (
      <MotionLink to={to} className={classes} whileTap={feedback} {...rest}>
        {children}
      </MotionLink>
    )
  }
  return (
    <MotionAnchor
      href={href}
      className={classes}
      whileTap={feedback}
      {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </MotionAnchor>
  )
}
