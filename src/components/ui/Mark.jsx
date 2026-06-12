export default function Mark({ size = 22, color = "var(--accent)" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className="mark">
      <rect x={12} y={1.5} width={14} height={14} rx={2} transform="rotate(45 12 2)" fill={color} />
      <path d="M12 7.5l3 2.2-1.15 3.5h-3.7L9 9.7 12 7.5Z" fill="var(--bg)" />
    </svg>
  )
}
