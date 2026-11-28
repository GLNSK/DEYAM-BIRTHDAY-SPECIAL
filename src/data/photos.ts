export type Photo = {
  id: number
  src: string
  caption: string
  memory: string
  style: string
}

const image = (filename: string) =>
  `${import.meta.env.BASE_URL}images/${filename}`

export const photos: Photo[] = [
  { id: 1, src: image('d3.jpeg'), caption: 'A little moment, a big memory', memory: 'THE GOOD TIMES', style: 'tilt-left' },
  { id: 2, src: image('d4.jpeg'), caption: 'The smile that makes everything better', memory: 'FAVOURITE SMILE', style: 'tilt-right' },
  { id: 3, src: image('d5.jpeg'), caption: 'U being wonderfully chaotic', memory: 'PURE CHAOS', style: 'straight' },
  { id: 4, src: image('d6.jpeg'), caption: 'A day worth keeping forever', memory: 'CORE MEMORY', style: 'tilt-left' },
  { id: 5, src: image('d7.jpeg'), caption: 'A little sunshine in a frame', memory: 'SUNSHINE', style: 'tilt-right' },
  { id: 6, src: image('d8.jpeg'), caption: 'Proof that the best days are Happened', memory: 'TOGETHER', style: 'straight' },
  { id: 7, src: image('d12.jpeg'), caption: 'One for the memory books', memory: 'UNFORGETTABLE', style: 'tilt-right' },
  { id: 8, src: image('d10.jpeg'), caption: 'The laugh was louder here', memory: 'LAUGH ATTACK', style: 'tilt-left' },
  { id: 9, src: image('d12.jpeg'), caption: 'A snapshot of happy', memory: 'HAPPY PLACE', style: 'straight' },
  { id: 10, src: image('d19.jpeg'), caption: 'favourite kind of madness', memory: 'BESTIES', style: 'tilt-right' },
  { id: 11, src: image('d21.jpeg'), caption: 'Little things, lovely memories', memory: 'LITTLE THINGS', style: 'tilt-left' },
  { id: 12, src: image('d23.jpeg'), caption: 'A moment you should replay', memory: 'REPLAY PLEASE', style: 'straight' },
  { id: 13, src: image('d31.jpeg'), caption: 'Another page in your story', memory: 'OUR STORY', style: 'tilt-right' },
  { id: 14, src: image('d24.jpeg'), caption: 'The kind of day you keep', memory: 'KEEP THIS', style: 'tilt-left' },
  { id: 15, src: image('d26.jpeg'), caption: 'A whole lot of love in one picture', memory: 'ALL THE LOVE', style: 'straight' },
  { id: 16, src: image('d27.jpeg'), caption: 'Just u, being u', memory: 'JUST US', style: 'tilt-right' },
  { id: 17, src: image('d28.jpeg'), caption: 'A memory with extra sparkle', memory: 'SPARKLE', style: 'tilt-left' },
  { id: 18, src: image('d36.jpeg'), caption: 'One more reason to smile', memory: 'SMILE FILE', style: 'straight' },
  { id: 19, src: image('d32.jpeg'), caption: 'Forever one of yours', memory: 'MY PEOPLE', style: 'tilt-right' },
  { id: 20, src: image('d17.jpeg'), caption: 'To a thousand more memories', memory: 'TO BE CONTINUED', style: 'tilt-left' }
]