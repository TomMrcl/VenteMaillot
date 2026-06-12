import { COLORS } from '@/lib/data'

export default function ColorDots({ colors, size }) {
  return (
    <div className="dots">
      {colors.map(c => (
        <span
          key={c}
          className="dot"
          title={COLORS[c]?.name}
          style={{
            background: COLORS[c]?.hex,
            width: size, height: size,
            borderColor: c === "black" ? "rgba(245,240,232,0.35)" : "rgba(245,240,232,0.2)",
          }}
        />
      ))}
    </div>
  )
}
