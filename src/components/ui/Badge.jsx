const Badge = ({ children, variant = 'default' }) => {
  const variants = {
    default: "border-white/20 text-white/60",
    primary: "border-primary text-primary",
    success: "border-green-500 text-green-500"
  }

  return (
    <span className={`text-[10px] font-bold uppercase border ${variants[variant]} px-2 py-1 rounded-full`}>
      {children}
    </span>
  )
}

export default Badge
