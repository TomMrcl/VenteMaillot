export default function SkeletonCard() {
  return (
    <div className="card">
      <div className="skel skel-media" style={{ borderRadius: 0, border: "none" }} />
      <div style={{ padding: "6px 0 14px" }}>
        <div className="skel-line" style={{ width: "40%", height: 9 }} />
        <div className="skel-line" style={{ width: "70%", height: 18 }} />
        <div className="skel-line" style={{ width: "30%" }} />
      </div>
    </div>
  )
}
