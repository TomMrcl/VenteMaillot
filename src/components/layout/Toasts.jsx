import { useStore } from '@/lib/store'
import { ICheck, IClose } from '@/lib/icons'

export default function Toasts() {
  const { toasts } = useStore()
  return (
    <div className="toasts">
      {toasts.map(t => (
        <div key={t.id} className={`toast${t.out ? " out" : ""}${t.type === "error" ? " toast-err" : ""}`}>
          {t.type === "add"
            ? <div className="toast-thumb ph" style={{ background: t.color || "var(--placeholder)" }} />
            : <div className="icon-btn" style={{ color: t.type === "error" ? "#e5484d" : "var(--accent)", width: 30, height: 30 }}>
                {t.type === "error" ? <IClose size={18} /> : <ICheck size={18} />}
              </div>
          }
          <div style={{ flex: 1 }}>
            <div className="toast-title">{t.title || "Info"}</div>
            {t.sub && <div className="toast-sub">{t.sub}</div>}
          </div>
        </div>
      ))}
    </div>
  )
}
