import React from 'react'

const Button = ({
  children,
  variant = 'primary',
  className = '',
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-semibold transition-all duration-300 hover:-translate-y-1'

  const variants = {
    primary: 'bg-racing-green text-white hover:bg-dark-green shadow-lg',
    gold: 'bg-premium-gold text-white hover:bg-[#705315]',
    outline: 'border border-racing-green text-racing-green hover:bg-racing-green hover:text-white',
  }

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
