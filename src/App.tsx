import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Heart,
  Music2,
  Pause,
  Sparkles,
  X,
  Mail,
  Stars,
} from 'lucide-react'

import Sticker from './components/Sticker'
import { photos } from './data/photos'
import { letters } from './data/letters'
import { reasons } from './data/reasons'
import { siteContent } from './data/content'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65 },
  },
}

function SectionTitle({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string
  title: string
  sub?: string
}) {
  return (
    <motion.div
      className="section-title"
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </motion.div>
  )
}

function Burst({ on }: { on: boolean }) {
  return (
    <AnimatePresence>
      {on && (
        <motion.div
          className="burst"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          aria-hidden="true"
        >
          {Array.from({ length: 48 }, (_, i) => (
            <i key={i} style={{ '--i': i } as React.CSSProperties}>
              {['✦', '♥', '✧', '✿'][i % 4]}
            </i>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function App() {
  const [entered, setEntered] = useState(false)
  const [music, setMusic] = useState(false)

  const [activeLetter, setActiveLetter] = useState<number | null>(null)
  const [activePhoto, setActivePhoto] = useState<number | null>(null)

  const [revealed, setRevealed] = useState<number[]>([])
  const [randomReason, setRandomReason] = useState<number | null>(null)

  const [cakeBlown, setCakeBlown] = useState(false)
  const [wish, setWish] = useState(false)
  const [finale, setFinale] = useState(false)

  const [mobileMenu, setMobileMenu] = useState(false)

  // Background music audio reference
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const nav = [
    'Home',
    'Memories',
    'Letters',
    'Doodles',
    'Reasons',
    'Cake',
    'Forever',
  ]

  const [navActive, setNavActive] = useState('Home')

  const reasonColors = [
    '#ffe0eb',
    '#e8e0ff',
    '#fff0d9',
    '#e3f4ed',
    '#ffe8d8',
  ]

  const activePhotoItem =
    activePhoto === null ? null : photos[activePhoto]

  // Background music play / pause
  const toggleMusic = async () => {
    const audio = audioRef.current

    if (!audio) {
      window.alert('Audio element was not found.')
      return
    }

    if (music) {
      audio.pause()
      setMusic(false)
      return
    }

    try {
      audio.volume = 0.45

      console.log('Trying to play:', audio.currentSrc)
      console.log('Audio ready state:', audio.readyState)

      await audio.play()

      setMusic(true)
      console.log('Birthday music started successfully!')
    } catch (error) {
      console.error('Music playback failed:', error)
      console.error('Audio URL:', audio.currentSrc)
      console.error('Network state:', audio.networkState)
      console.error('Ready state:', audio.readyState)

      setMusic(false)

      window.alert(
        `Music playback failed.\n\nError: ${
          error instanceof Error ? error.message : String(error)
        }\n\nAudio URL: ${audio.currentSrc}`
      )
    }
  }

  const nextPhoto = (delta: number) =>
    setActivePhoto((v) =>
      v === null ? null : (v + delta + photos.length) % photos.length
    )

  const random = () =>
    setRandomReason(Math.floor(Math.random() * reasons.length))

  const toggleReason = (i: number) =>
    setRevealed((old) =>
      old.includes(i) ? old.filter((x) => x !== i) : [...old, i]
    )

  const scrollTo = (id: string) => {
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: 'smooth' })

    setNavActive(id)
    setMobileMenu(false)
  }

  const doodles = useMemo(
    () => [
      'heart',
      'flower',
      'butterfly',
      'bow',
      'star',
      'sparkle',
      'bear',
      'cupcake',
      'cloud',
      'cat',
      'balloon',
      'ribbon',
    ],
    []
  )

  return (
    <main>
      {/* Background music */}
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}audio/birthday-music.mp3`}
        loop
        preload="auto"
      />

      <Burst on={entered && !finale} />

      {!entered && (
        <motion.div
          className="intro-screen"
          exit={{ opacity: 0 }}
          initial={{ opacity: 1 }}
        >
          <div className="intro-stars">
            <Sticker type="star" />
            <Sticker type="butterfly" />
            <Sticker type="flower" />
          </div>

          <motion.div
            className="envelope"
            initial={{ y: 35, scale: 0.85 }}
            animate={{ y: [0, -9, 0], scale: 1 }}
            transition={{ y: { repeat: Infinity, duration: 3 } }}
          >
            <div className="env-flap" />
            <div className="env-heart">♥</div>
            <span className="env-label">
              A LITTLE SOMETHING FOR YOU
            </span>
          </motion.div>

          <p className="script intro-hey">Hey DEYAM! 💗</p>

          <h1>
            Someone has prepared
            <br />
            something special for you...
          </h1>

          <button
            className="pill-button primary"
            onClick={() => {
              setEntered(true)

              window.setTimeout(() => {
                document
                  .getElementById('home')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }, 100)
            }}
          >
            OPEN YOUR SURPRISE
            <Heart size={17} fill="currentColor" />
          </button>

          <span className="tiny-note">
            made with love, just for you
          </span>
        </motion.div>
      )}

      {entered && (
        <>
          <header className="topbar">
            <button
              className="brand"
              onClick={() => scrollTo('Home')}
            >
              d<span>♥</span>yam.
            </button>

            <button
              className="mobile-toggle"
              onClick={() => setMobileMenu(!mobileMenu)}
              aria-label="Toggle navigation"
            >
              ☰
            </button>

            <nav
              className={
                mobileMenu ? 'nav-links open' : 'nav-links'
              }
            >
              {nav.map((n) => (
                <button
                  key={n}
                  className={navActive === n ? 'active' : ''}
                  onClick={() => scrollTo(n)}
                >
                  {n}
                </button>
              ))}
            </nav>

            {/* Functional music button */}
            <button
              className="music-button"
              onClick={toggleMusic}
              aria-label={
                music ? 'Turn music off' : 'Turn music on'
              }
              aria-pressed={music}
            >
              {music ? (
                <Pause size={16} />
              ) : (
                <Music2 size={16} />
              )}

              <span>{music ? 'Music on' : 'Music off'}</span>
            </button>
          </header>

          <section id="home" className="hero section-pad">
            <div className="hero-copy">
              <span className="eyebrow">
                ✦ TODAY IS ALL ABOUT YOU ✦
              </span>

              <h1>
                HAPPY
                <br />
                <em>BIRTHDAY,</em>
                <br />
                <span>DEYAM!</span> 🎀
              </h1>

              <p className="hero-sub">{siteContent.tagline}</p>

              <p className="hero-desc">{siteContent.intro}</p>

              <div className="hero-actions">
                <button
                  className="pill-button primary"
                  onClick={() => scrollTo('Memories')}
                >
                  LET'S CELEBRATE
                  <Heart size={16} fill="currentColor" />
                </button>

                <span className="date-tag">
                  🎂 {siteContent.date}
                </span>
              </div>
            </div>

            <div className="hero-art">
              <Sticker
                type="butterfly"
                className="hero-butterfly"
              />

              <Sticker
                type="sparkle"
                className="hero-sparkle"
              />

              <div className="sunburst" />

              <div className="cake-illustration">
                <div className="candle">✦</div>
                <div className="flame">♨</div>

                <div className="cake-top">
                  <span>♡</span>
                  <span>♡</span>
                  <span>♡</span>
                </div>

                <div className="cake-mid">
                  <i>✿</i>
                  <i>♥</i>
                  <i>✿</i>
                </div>

                <div className="cake-base">DEYAM</div>
                <div className="cake-plate" />
              </div>

              <div className="balloon b1">🎈</div>
              <div className="balloon b2">🎈</div>

              <div className="hero-note">
                the world is
                <br />
                cuter with you
                <br />
                in it! <span>♡</span>
              </div>
            </div>

            <button
              className="scroll-cue"
              onClick={() => scrollTo('Memories')}
            >
              SCROLL TO EXPLORE
              <ArrowDown size={15} />
            </button>

            <Sticker
              type="flower"
              className="hero-flower"
            />
          </section>

          <section
            id="memories"
            className="memories section-pad"
          >
            <SectionTitle
              eyebrow="LITTLE MOMENTS, BIG FEELINGS"
              title="Your Memory Lane 📸"
              sub="Twenty little frames waiting for your favourite memories. Tap any photo to make it bigger."
            />

            <div className="photo-grid">
              {photos.map((p, i) => (
                <motion.button
                  key={p.id}
                  className={`photo-card ${p.style}`}
                  onClick={() => setActivePhoto(i)}
                  whileHover={{
                    scale: 1.055,
                    rotate: 0,
                    y: -7,
                  }}
                  whileTap={{ scale: 0.97 }}
                  initial={{
                    opacity: 0,
                    y: 30,
                    rotate: i % 2 ? 3 : -3,
                  }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <span className="tape" />

                  <img
                    src={p.src}
                    alt={`Memory ${p.id}: ${p.caption}`}
                    loading="lazy"
                  />

                  <span className="photo-caption">
                    {p.caption}
                  </span>

                  <small>
                    {p.memory} · #
                    {String(p.id).padStart(2, '0')}
                  </small>

                  <span className="photo-heart">♡</span>
                </motion.button>
              ))}
            </div>

            <div className="gallery-foot script">
              More memories to come... always. ♡
            </div>
          </section>

          <section
            id="letters"
            className="letters section-pad"
          >
            <SectionTitle
              eyebrow="WORDS FROM MY HEART"
              title="A Few Little Letters 💌"
              sub="Six tiny envelopes. Six reminders of how much you mean to me."
            />

            <div className="letter-grid">
              {letters.map((l, i) => (
                <motion.button
                  key={l.title}
                  className="letter-card"
                  onClick={() => setActiveLetter(i)}
                  whileHover={{
                    y: -9,
                    rotate: i % 2 ? 2 : -2,
                  }}
                  whileTap={{ scale: 0.97 }}
                >
                  <div className="letter-envelope">
                    <Mail size={45} strokeWidth={1.2} />
                    <span>♥</span>
                  </div>

                  <small>
                    LETTER {String(i + 1).padStart(2, '0')}
                  </small>

                  <h3>{l.title}</h3>
                  <p>{l.stamp}</p>
                  <b>OPEN ME ↗</b>
                </motion.button>
              ))}
            </div>
          </section>

          <section
            id="doodles"
            className="doodles section-pad"
          >
            <SectionTitle
              eyebrow="A WHOLE LOT OF CUTE"
              title="Doodle Sticker Wonderland ✨"
              sub="A tiny sticker universe, because one can never have too many cute things."
            />

            <div className="sticker-cloud">
              {doodles.map((d, i) => (
                <motion.div
                  key={d}
                  className="sticker-tile"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{
                    opacity: 1,
                    scale: 1,
                    rotate: i % 2 ? 8 : -8,
                  }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.045 }}
                  whileHover={{
                    scale: 1.15,
                    rotate: 0,
                  }}
                >
                  <Sticker type={d} />
                  <span>{d}</span>
                </motion.div>
              ))}
            </div>

            <div className="doodle-note script">
              collecting smiles, one doodle at a time ♡
            </div>
          </section>

          <section
            id="reasons"
            className="reasons section-pad"
          >
            <SectionTitle
              eyebrow="THIS LIST COULD GO ON FOREVER"
              title="100 Little Reasons You're Special 💖"
              sub="Tap a card to reveal a little truth. Every single one is yours."
            />

            <div className="reason-feature">
              <div>
                <span className="eyebrow">
                  A RANDOM REMINDER
                </span>

                <p className="script">
                  {randomReason === null
                    ? 'Need a little reminder?'
                    : reasons[randomReason]}
                </p>
              </div>

              <button
                className="pill-button secondary"
                onClick={random}
              >
                <Sparkles size={16} />
                SURPRISE ME
              </button>
            </div>

            <div className="reason-grid">
              {reasons.map((r, i) => (
                <button
                  key={i}
                  className={`reason-card ${
                    revealed.includes(i) ? 'revealed' : ''
                  }`}
                  style={
                    {
                      '--card-color':
                        reasonColors[i % reasonColors.length],
                    } as React.CSSProperties
                  }
                  onClick={() => toggleReason(i)}
                  aria-expanded={revealed.includes(i)}
                >
                  <span className="reason-number">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {revealed.includes(i) ? (
                    <span className="reason-text">{r}</span>
                  ) : (
                    <span className="reason-hidden">
                      tap to open <b>♡</b>
                    </span>
                  )}
                </button>
              ))}
            </div>
          </section>

          <section
            id="cake"
            className="cake-section section-pad"
          >
            <SectionTitle
              eyebrow="MAKE A WISH, BIRTHDAY GIRL"
              title="Your Birthday Cake 🎂"
              sub="Close your eyes, make a wish, DEYAM!"
            />

            <div className="wish-area">
              <div
                className={`wish-cake ${
                  cakeBlown ? 'blown' : ''
                }`}
              >
                <div className="wish-flames">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <span key={i}>🔥</span>
                  ))}
                </div>

                <div className="wish-layer top-layer">
                  ♡　♡　♡
                </div>

                <div className="wish-layer middle-layer">
                  ✿　DEYAM　✿
                </div>

                <div className="wish-layer bottom-layer">
                  ♡　♡　♡
                </div>

                <div className="wish-plate" />
              </div>

              <p className="script wish-prompt">
                {wish
                  ? 'May every beautiful wish find its way to you! ✨'
                  : 'Close your eyes, make a wish, DEYAM! ✨'}
              </p>

              <button
                className="pill-button primary"
                onClick={() => {
                  setCakeBlown(true)
                  setWish(true)
                  setFinale(true)

                  window.setTimeout(
                    () => setFinale(false),
                    2400
                  )
                }}
              >
                {cakeBlown
                  ? 'WISH SENT! 💗'
                  : 'BLOW OUT THE CANDLES'}
              </button>

              <Burst on={finale} />
            </div>
          </section>

          <section
            id="forever"
            className="forever section-pad"
          >
            <SectionTitle
              eyebrow="A BOND THAT FEELS LIKE HOME"
              title="Some Bonds Are Beyond Blood. ♡"
              sub="Somewhere between all the laughs and little moments, you became family."
            />

            <div className="friendship-grid">
              {siteContent.friendship.map((f, i) => (
                <motion.article
                  key={f.title}
                  className="friend-card"
                  whileInView={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 24 }}
                  viewport={{ once: true }}
                >
                  <span>{['♡', '✿', '✦'][i]}</span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </motion.article>
              ))}
            </div>

            <div className="quote-paper">
              <span className="script">“</span>

              <p className="script">
                Not every family is made by birth. Some are found,
                chosen, and loved into existence.
              </p>

              <small>— YOUR NOT-BY-BLOOD FAMILY</small>

              <Sticker type="bow" />
            </div>
          </section>

          <section className="final-surprise section-pad">
            <div className="final-decor">
              <Sticker type="butterfly" />
              <Sticker type="star" />
              <Sticker type="flower" />
            </div>

            <span className="eyebrow">
              ONE LAST THING, DEYAM...
            </span>

            <h2>
              YOU ARE
              <br />
              <em>SO LOVED.</em>
            </h2>

            <div className="final-card">
              <div className="final-photo">
                <img
                  src={`${import.meta.env.BASE_URL}images/final-photo.jpeg`}
                  alt="MY DEAR DEYAM, FOREVER MY CHEERLEADER"
                />
              </div>

              <p>{siteContent.finalMessage}</p>

              <span className="script">
                Forever your cheerleader. ♡
              </span>
            </div>

            <button
              className="pill-button primary"
              onClick={() => {
                setFinale(true)

                window.setTimeout(
                  () => setFinale(false),
                  2800
                )
              }}
            >
              CELEBRATE YOU AGAIN
              <Stars size={17} />
            </button>

            <div className="copyright">
              MADE WITH ♡ FOR DIVYA · 29 NOVEMBER
            </div>
          </section>

          <footer>
            <span className="script">
              doodles, dreams & a whole lot of love
            </span>

            <span>© DEYAM'S LITTLE WORLD</span>
          </footer>

          <button
            className="back-top"
            onClick={() => scrollTo('Home')}
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </button>

          <Burst on={finale} />

          {/* LETTER MODAL */}
          <AnimatePresence>
            {activeLetter !== null && (
              <motion.div
                className="modal-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveLetter(null)}
              >
                <motion.div
                  className="letter-modal"
                  initial={{ y: 35, scale: 0.92 }}
                  animate={{ y: 0, scale: 1 }}
                  exit={{ y: 20, scale: 0.95 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    className="modal-close"
                    onClick={() => setActiveLetter(null)}
                    aria-label="Close letter"
                  >
                    <X />
                  </button>

                  <span className="eyebrow">
                    {letters[activeLetter].stamp}
                  </span>

                  <h2 className="script">
                    {letters[activeLetter].title}
                  </h2>

                  <div className="letter-body">
                    {letters[activeLetter].body
                      .split('\n')
                      .map((line, i) => (
                        <p key={i}>{line || '\u00a0'}</p>
                      ))}
                  </div>

                  <div className="modal-actions">
                    <button
                      onClick={() =>
                        setActiveLetter(
                          (activeLetter + letters.length - 1) %
                            letters.length
                        )
                      }
                    >
                      <ChevronLeft />
                      PREVIOUS
                    </button>

                    <button
                      onClick={() =>
                        setActiveLetter(
                          (activeLetter + 1) % letters.length
                        )
                      }
                    >
                      NEXT
                      <ChevronRight />
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* PHOTO VIEWER */}
          <AnimatePresence>
            {activePhotoItem && (
              <motion.div
                className="modal-backdrop photo-viewer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActivePhoto(null)}
              >
                <button
                  className="viewer-close"
                  onClick={() => setActivePhoto(null)}
                  aria-label="Close photo"
                >
                  <X />
                </button>

                <button
                  className="viewer-prev"
                  onClick={(e) => {
                    e.stopPropagation()
                    nextPhoto(-1)
                  }}
                  aria-label="Previous photo"
                >
                  <ChevronLeft />
                </button>

                <motion.div
                  className="viewer-frame"
                  key={activePhotoItem.id}
                  initial={{ scale: 0.85, rotate: -3 }}
                  animate={{ scale: 1, rotate: 0 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <img
                    src={activePhotoItem.src}
                    alt={activePhotoItem.caption}
                  />

                  <h3>{activePhotoItem.caption}</h3>
                  <small>{activePhotoItem.memory}</small>
                </motion.div>

                <button
                  className="viewer-next"
                  onClick={(e) => {
                    e.stopPropagation()
                    nextPhoto(1)
                  }}
                  aria-label="Next photo"
                >
                  <ChevronRight />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </main>
  )
}