const mkIcon = (paths, fill) => function Icon({ size = 20, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24"
      fill={fill ? "currentColor" : "none"}
      stroke={fill ? "none" : "currentColor"}
      strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" {...rest}>
      {paths.map((d, i) => <path key={i} d={d} />)}
    </svg>
  )
}

export const ICart    = mkIcon(["M3 5h2l2.4 11.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.78L21 8H6.5", "M9 21a1 1 0 1 0 0-.01", "M18 21a1 1 0 1 0 0-.01"])
export const ISearch  = mkIcon(["M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z", "M21 21l-4.3-4.3"])
export const IHeart   = mkIcon(["M12 20s-7-4.5-9.3-9C1.2 8.2 2.6 5 5.8 5 7.8 5 9 6.2 12 9c3-2.8 4.2-4 6.2-4 3.2 0 4.6 3.2 3.1 6-2.3 4.5-9.3 9-9.3 9Z"])
export const IMenu    = mkIcon(["M3 6h18", "M3 12h18", "M3 18h18"])
export const IClose   = mkIcon(["M6 6l12 12", "M18 6 6 18"])
export const IArrowR  = mkIcon(["M5 12h14", "M13 6l6 6-6 6"])
export const IArrowL  = mkIcon(["M19 12H5", "M11 18l-6-6 6-6"])
export const ICheck   = mkIcon(["M20 6 9 17l-5-5"])
export const IPlus    = mkIcon(["M12 5v14", "M5 12h14"])
export const IMinus   = mkIcon(["M5 12h14"])
export const ITrash   = mkIcon(["M4 7h16", "M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2", "M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13"])
export const IEdit    = mkIcon(["M12 20h9", "M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"])
export const IBox     = mkIcon(["M21 8 12 3 3 8l9 5 9-5Z", "M3 8v8l9 5 9-5V8", "M12 13v8"])
export const IBag     = mkIcon(["M6 8h12l1 12H5L6 8Z", "M9 8V6a3 3 0 0 1 6 0v2"])
export const IGear    = mkIcon(["M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z", "M19 12a7 7 0 0 0-.1-1.3l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2.2-1.3L14 2h-4l-.3 2.4A7 7 0 0 0 7.5 5.7l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .9.1 1.3l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2.2 1.3L10 22h4l.3-2.4a7 7 0 0 0 2.2-1.3l2.4 1 2-3.4-2-1.6c.1-.4.1-.9.1-1.3Z"])
export const IStar    = mkIcon(["M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8 6.8 19.5l1-5.8L3.5 9.6l5.9-.9L12 3Z"], true)
export const IInstagram = mkIcon(["M16 3H8a5 5 0 0 0-5 5v8a5 5 0 0 0 5 5h8a5 5 0 0 0 5-5V8a5 5 0 0 0-5-5Z", "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z", "M17.5 6.5h.01"])
export const ITruck   = mkIcon(["M3 6h11v9H3z", "M14 9h4l3 3v3h-7", "M7 19a2 2 0 1 0 0-.01", "M17 19a2 2 0 1 0 0-.01"])
export const IBall    = mkIcon(["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z", "M12 7.5l3.5 2.5-1.3 4h-4.4l-1.3-4L12 7.5Z"])
