export default function Placeholder({ label = "PRODUCT SHOT", ratio, style, className = "" }) {
  return (
    <div className={`ph ${className}`} style={{ aspectRatio: ratio, ...style }}>
      <span className="ph-label">{label}</span>
    </div>
  )
}
