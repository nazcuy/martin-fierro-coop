const Button = ({ children, onClick, variant = 'primary', className = '', disabled = false, type = 'button' }) => {
  const baseStyle = "font-bold uppercase tracking-wide text-sm border-2 px-6 py-3 transition-all transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed"

  const variants = {
    primary: "bg-primary text-white border-transparent hover:bg-white hover:text-black hover:border-black shadow-none hover:shadow-neo-white hover:-translate-y-1",
    secondary: "bg-white text-black border-black shadow-neo hover:bg-primary hover:text-white hover:-translate-y-1",
    outline: "bg-transparent text-white border-white/20 hover:bg-white/10",
    ghost: "bg-transparent text-white border-transparent hover:bg-white/10"
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} rounded-full ${className}`}
    >
      {children}
    </button>
  )
}

export default Button
