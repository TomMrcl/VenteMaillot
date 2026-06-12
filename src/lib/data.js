export const COLORS = {
  black:  { name: "Noir",     hex: "#0A0A0A" },
  bone:   { name: "Os",       hex: "#F5F0E8" },
  amber:  { name: "Ambre",    hex: "#F59E0B" },
  forest: { name: "Sapin",    hex: "#1F5F3F" },
  navy:   { name: "Marine",   hex: "#1E3A5F" },
  blood:  { name: "Bordeaux", hex: "#6B2737" },
  grey:   { name: "Béton",    hex: "#6B6B6B" },
  sky:    { name: "Ciel",     hex: "#7FB2D9" },
}

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL"]

export const PRODUCTS = [
  { id: "numero-10",   name: "Numéro 10",     cat: "Tee oversize",  price: 49, colors: ["black","bone","amber"],   sizes: SIZES, soldSizes: [],         badge: "NEW", best: true,  desc: "Hommage au meneur de jeu. Coton lourd 240g/m², coupe oversize, sérigraphie dos floquée « 10 ».", stock: 42, status: "Actif" },
  { id: "vestiaire",   name: "Vestiaire",      cat: "Tee classique", price: 39, colors: ["bone","grey","navy"],     sizes: SIZES, soldSizes: ["XS"],      badge: "NEW", best: true,  desc: "L'odeur du liniment et des crampons. Jersey peigné, col côtelé renforcé, broderie poitrine.", stock: 88, status: "Actif" },
  { id: "tifo",        name: "Tifo",           cat: "Tee graphique", price: 55, colors: ["black","blood","amber"],  sizes: SIZES, soldSizes: [],         badge: null,  best: true,  desc: "La chorégraphie du virage figée sur le tissu. Impression all-over, finition mate.", stock: 17, status: "Actif" },
  { id: "contre-pied", name: "Contre-Pied",    cat: "Tee oversize",  price: 52, colors: ["navy","bone","black"],    sizes: SIZES, soldSizes: ["XXL"],    badge: "NEW", best: false, desc: "Changement de rythme. Coupe boxy, manches tombantes, patch tissé latéral.", stock: 31, status: "Actif" },
  { id: "ultras",      name: "Ultras",         cat: "Tee graphique", price: 49, colors: ["black","blood"],          sizes: SIZES, soldSizes: [],         badge: null,  best: true,  desc: "Pour ceux qui chantent jusqu'au bout. Coton bio 220g, typographie condensée dos.", stock: 64, status: "Actif" },
  { id: "prolongations",name: "Prolongations", cat: "Tee classique", price: 42, colors: ["forest","bone","black"],  sizes: SIZES, soldSizes: [],         badge: null,  best: false, desc: "90 minutes ne suffisent jamais. Maille douce, coupe regular, étiquette woven.", stock: 73, status: "Actif" },
  { id: "derby",       name: "Derby",          cat: "Tee oversize",  price: 54, colors: ["sky","navy","bone"],      sizes: SIZES, soldSizes: ["XS","S"], badge: null,  best: false, desc: "Le match qui divise la ville. Coton lourd, col rond travaillé, flocage bi-ton.", stock: 9,  status: "Stock faible" },
  { id: "but-vainqueur",name: "But Vainqueur", cat: "Tee graphique", price: 59, colors: ["amber","black","bone"],   sizes: SIZES, soldSizes: [],         badge: "NEW", best: true,  desc: "La 90e+4. Sérigraphie or signature, coupe premium, ourlet renforcé.", stock: 25, status: "Actif" },
  { id: "hors-jeu",    name: "Hors-Jeu",       cat: "Tee classique", price: 39, colors: ["grey","black","bone"],    sizes: SIZES, soldSizes: [],         badge: null,  best: false, desc: "À une foulée près. Jersey léger 180g, coupe ajustée, print discret cœur.", stock: 51, status: "Actif" },
  { id: "troisieme-mi-temps", name: "3e Mi-Temps", cat: "Tee oversize", price: 47, colors: ["blood","bone","forest"], sizes: SIZES, soldSizes: [],      badge: null,  best: false, desc: "Le vrai match commence après. Coupe relax, poche poitrine, broderie ton sur ton.", stock: 38, status: "Actif" },
  { id: "capitaine",   name: "Capitaine",      cat: "Tee classique", price: 45, colors: ["navy","amber","black"],   sizes: SIZES, soldSizes: ["L"],      badge: null,  best: false, desc: "Le brassard se mérite. Maille structurée, col renforcé, écusson brodé bras.", stock: 0,  status: "Rupture" },
  { id: "maillot-09",  name: "Maillot 09",     cat: "Tee graphique", price: 56, colors: ["bone","blood","black"],   sizes: SIZES, soldSizes: [],         badge: "NEW", best: true,  desc: "L'avant-centre numéro 9. Inspiration jersey rétro, rayures tissées, flocage dorsal.", stock: 22, status: "Actif" },
]

export const ORDERS = [
  { id: "FZ-1042", client: "L. Moreau",   email: "l.moreau@mail.fr",  date: "12 juin 2026", items: 2, total: 104, status: "En attente" },
  { id: "FZ-1041", client: "A. Diallo",   email: "a.diallo@mail.fr",  date: "12 juin 2026", items: 1, total: 55,  status: "Expédiée" },
  { id: "FZ-1040", client: "C. Bernard",  email: "c.bernard@mail.fr", date: "11 juin 2026", items: 3, total: 147, status: "Livrée" },
  { id: "FZ-1039", client: "S. Nakamura", email: "s.naka@mail.fr",    date: "11 juin 2026", items: 1, total: 49,  status: "Livrée" },
  { id: "FZ-1038", client: "M. Rossi",    email: "m.rossi@mail.fr",   date: "10 juin 2026", items: 2, total: 98,  status: "Expédiée" },
  { id: "FZ-1037", client: "E. Petit",    email: "e.petit@mail.fr",   date: "10 juin 2026", items: 4, total: 188, status: "En attente" },
  { id: "FZ-1036", client: "J. Costa",    email: "j.costa@mail.fr",   date: "09 juin 2026", items: 1, total: 42,  status: "Livrée" },
]

export const getProduct = (id) => PRODUCTS.find(p => p.id === id)
export const newProducts = () => PRODUCTS.filter(p => p.badge === "NEW").slice(0, 3)
export const bestSellers = () => PRODUCTS.filter(p => p.best).slice(0, 4)
export const eur = (n) => `${Number(n).toFixed(0)} €`
