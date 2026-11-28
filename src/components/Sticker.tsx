import { motion } from 'framer-motion'
const art: Record<string, string> = { heart: '💗', flower: '🌼', butterfly: '🦋', bow: '🎀', star: '⭐', sparkle: '✨', bear: '🧸', cupcake: '🧁', cloud: '☁️', cat: '🐱', balloon: '🎈', ribbon: '🎗️' }
export default function Sticker({ type = 'heart', className = '' }: { type?: string; className?: string }) {
  return <motion.span aria-hidden="true" className={`sticker ${className}`} animate={{ y: [0, -9, 0], rotate: [-5, 5, -5] }} transition={{ duration: 4 + type.length % 3, repeat: Infinity, ease: 'easeInOut' }}>{art[type] ?? '✨'}</motion.span>
}
