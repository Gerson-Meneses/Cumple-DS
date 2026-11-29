import { useState } from 'react'
import Bunny from './components/Bunny.jsx'
import Cake from './components/Cake.jsx'
import Confetti from './components/Confetti.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'
import Reveal from './components/Reveal.jsx'
import Sparkles from './components/Sparkles.jsx'

const PLAYLIST_URL =
  'https://music.youtube.com/playlist?list=PLfuKWp2uYjO4&si=0Iy7r50VWDPEDH38&drli=1'

const marqueeItems = [
  'Welcome to the Magic Shop',
  'So show me, I\u2019ll show you',
  'Lágrimas \u2192 sonrisas',
  'Un deseo en cada frasco',
  'BORAHAE',
  'Abierto solo para Decsy',
]

const tracks = [
  {
    initial: 'D',
    number: '01',
    title: 'Dynamite',
    tag: 'para encender la noche',
    text: 'La que prende la fiesta desde el primer segundo. Hoy el mundo brilla un poquito más, y tú también.',
    line: 'light it up like dynamite',
  },
  {
    initial: 'E',
    number: '02',
    title: 'Epiphany',
    tag: 'para quererte primero',
    text: 'Un recordatorio suave de que la persona que más tienes que amar en este mundo eres tú. Alma preciosa.',
    line: 'I\u2019m the one I should love',
  },
  {
    initial: 'C',
    number: '03',
    title: 'Come Over',
    tag: 'para quedarse',
    text: 'Un plan sin excusas: venir, sentarse un rato y no querer irse. La tienda tiene sitio para ti en el mostrador.',
    line: 'ven, quédate un rato más',
  },
  {
    initial: 'S',
    number: '04',
    title: 'Super Tuna',
    tag: 'para reír sin motivo',
    text: 'Porque la magia también es caos feliz. Aquí caben las carcajadas, aunque no tengan ningún sentido.',
    line: 'tuna, tuna, tuna',
  },
  {
    initial: 'Y',
    number: '05',
    title: 'Your Eyes Tell',
    tag: 'para los días grises',
    text: 'Para cuando sobran las palabras. Basta con mirarte para saber que todo va a estar bien.',
    line: 'your eyes tell',
  },
]

function StarIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 2.8c.6 4.6 2.6 6.6 7.2 7.2-4.6.6-6.6 2.6-7.2 7.2-.6-4.6-2.6-6.6-7.2-7.2 4.6-.6 6.6-2.6 7.2-7.2Z"
        fill="currentColor"
      />
    </svg>
  )
}

function HeartIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 20.2c-1.2-.9-8.6-5.6-8.6-11.1 0-3.1 2.2-5.2 5-5.2 1.7 0 3 1 3.6 2.2.6-1.2 1.9-2.2 3.6-2.2 2.8 0 5 2.1 5 5.2 0 5.5-7.4 10.2-8.6 11.1Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 10h12m-4.5-4.5L16 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function NoteIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M7.4 14.6V5.2l7.4-1.7v9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="5.2" cy="15.4" rx="2.4" ry="1.9" fill="currentColor" />
      <ellipse cx="12.6" cy="13.4" rx="2.4" ry="1.9" fill="currentColor" />
    </svg>
  )
}

function FlameIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 17.2c3.3 0 5.5-2.2 5.5-5.1 0-2.3-1.3-4.1-3-5.7-.5 1.2-1.3 2-2.2 2.4.1-2.8-1.1-4.8-2.9-6.2.1 2-1.1 3.4-2.3 5.1-.8 1.2-1.1 2.6-1.1 4.4 0 2.9 2.2 5.1 5.5 5.1Z"
        fill="currentColor"
      />
      <path d="M10 16.4c1.4 0 2.4-1.1 2.4-2.5 0-1.3-1-2.4-2.4-3.8-1.4 1.4-2.4 2.5-2.4 3.8 0 1.4 1 2.5 2.4 2.5Z" fill="#f5edff" />
    </svg>
  )
}

function ResetIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4.3 8.2A6.2 6.2 0 1 1 4.1 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M4.1 3.8v4.6h4.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function App() {
  const [wishMade, setWishMade] = useState(false)
  const [confettiBurst, setConfettiBurst] = useState(0)

  const handleWish = () => {
    if (wishMade) {
      setWishMade(false)
      return
    }

    setWishMade(true)
    setConfettiBurst((current) => current + 1)
  }

  return (
    <div className="ms-page" id="inicio">
      <div className="aurora" aria-hidden="true">
        <span className="aurora__orb aurora__orb--one" />
        <span className="aurora__orb aurora__orb--two" />
        <span className="aurora__orb aurora__orb--three" />
      </div>
      <Sparkles />

      <header className="ms-header">
        <a className="ms-brand" href="#inicio" aria-label="Volver al inicio de la Magic Shop">
          <span className="ms-brand__mark">
            <StarIcon />
          </span>
          <span className="ms-brand__text">
            Magic Shop
            <small>para Decsy</small>
          </span>
        </a>

        <nav className="ms-nav" aria-label="Navegación principal">
          <a href="#carta">Tienda</a>
          <a href="#playlist">Playlist</a>
          <a href="#deseo">Deseo</a>
        </nav>

        <span className="ms-header__pill">
          <i />
          abierto
        </span>
      </header>

      <main>
        <section className="ms-hero" aria-labelledby="hero-title">
          <div className="ms-hero__grid">
            <div className="ms-hero__copy">
              <span className="ms-eyebrow">
                <StarIcon />
                Welcome to the Magic Shop
              </span>

              <h1 className="ms-hero__title" id="hero-title">
                <span className="ms-hero__kick">Feliz cumpleaños,</span>
                <span className="ms-hero__name">Decsy</span>
              </h1>

              <p className="ms-hero__lead">
                Hoy hice esto para ti. Aquí las lágrimas se cambian por sonrisas y los deseos se
                guardan en frascos de luz. Pasa, que la magia ya empezó.
              </p>

              <div className="ms-hero__actions">
                <a className="ms-button ms-button--primary" href="#carta">
                  Carta
                  <ArrowIcon />
                </a>
                <a className="ms-button ms-button--ghost" href="#playlist">
                  <NoteIcon />
                  Ver la playlist
                </a>
              </div>

              <div className="ms-hero__chips" aria-label="Detalles de la sorpresa">
                <span>BTS <sup>7</sup></span>
                <span>borahae</span>
                <span>so show me</span>
              </div>
            </div>

            <div className="ms-shop">
              <span className="ms-shop__glow" aria-hidden="true" />
              <span className="ms-shop__ring" aria-hidden="true" />
              <span className="ms-shop__ring ms-shop__ring--two" aria-hidden="true" />

              <article className="ms-window" aria-label="Escaparate de la Magic Shop">
                <div className="ms-window__top">
                  <span className="ms-window__sign">Magic Shop</span>
                  <span className="ms-window__open">
                    <i />
                    open
                  </span>
                </div>

                <div className="ms-window__stage">
                  <Bunny />
                  <span className="ms-window__tag ms-window__tag--one">1 sonrisa</span>
                  <span className="ms-window__tag ms-window__tag--two">deseos ✦</span>
                  <span className="ms-window__bottle ms-window__bottle--one" aria-hidden="true">✦</span>
                  <span className="ms-window__bottle ms-window__bottle--two" aria-hidden="true">✧</span>
                </div>

                <div className="ms-window__bottom">
                  <span>lágrimas</span>
                  <span className="ms-window__arrow">→</span>
                  <span>sonrisas</span>
                </div>
              </article>

              <span className="ms-ticket">admit one · para Decsy</span>
            </div>
          </div>
        </section>

        <div className="ms-marquee" aria-hidden="true">
          <div className="ms-marquee__track">
            <div className="ms-marquee__group">
              {marqueeItems.map((item) => (
                <span className="ms-marquee__item" key={item}>
                  {item}
                  <span className="ms-marquee__star">✦</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <section className="ms-pass" aria-label="Tu entrada a la tienda">
          <Reveal className="ms-pass__ticket">
            <div className="ms-pass__side">Magic Shop</div>
            <div className="ms-pass__body">
              <span className="ms-pass__kicker">Admit one</span>
              <strong>Entrada válida por un deseo</strong>
              <span className="ms-pass__meta">Para: Decsy · Válida: hoy y siempre</span>
            </div>
            <div className="ms-pass__stub">
              <span>✦</span>
              <span>BTS</span>
            </div>
          </Reveal>
        </section>

        <section className="ms-section ms-letter" id="carta">
          <Reveal className="ms-letter__intro">
            <span className="ms-eyebrow">
              <StarIcon />
              La carta del tendero
            </span>
            <h2 className="ms-title">
              Todo lo bonito
              <br />
              <em>se guarda aquí.</em>
            </h2>
            <p className="ms-lead">
              Bienvenida a mi tienda. No vendo nada: solo cambio lágrimas por sonrisas, guardo deseos en frascos de luz
              y dejo la puerta abierta para los días en que necesites un lugar donde no tengas que ser perfecta.
            </p>

            <div className="ms-quote">
              <span className="ms-quote__mark">“</span>
              <p>You gave me the best of me, so you&apos;ll give you the best of you.</p>
              <span className="ms-quote__caption">MAGIC SHOP · BTS</span>
            </div>

            <div className="ms-chips" aria-label="Frases de la tienda">
              <span>so show me</span>
              <span>I&apos;ll show you</span>
              <span>borahae</span>
              <span>magia para ti</span>
            </div>
          </Reveal>

          <Reveal className="ms-letter__wrap" delay={140}>
            <article className="ms-paper">
              <div className="ms-paper__header">
                <span className="ms-paper__monogram">D</span>
                <div className="ms-paper__heading">
                  <span>PARA DECSY</span>
                  <span className="ms-paper__soft">CON TODO MI CARIÑO</span>
                </div>
                <span className="ms-paper__heart">
                  <HeartIcon />
                </span>
              </div>

              <div className="ms-paper__body">
                <p className="ms-paper__hello">Decsy,</p>
                <p>
                  Bienvenida a la Magic Shop. Si hoy te sientes invencible, quédate. Si hoy te sientes cansada,
                  también. La tienda está abierta justo para los días en que necesitas un lugar donde no tengas que ser
                  perfecta.
                </p>
                <p>
                  Gracias por ser de esas personas que aparecen como un truco de magia: sin ruido, y de pronto todo
                  tiene más sentido. Gracias por tu risa, por tus locuras y por recordarme que el mejor truco de todos
                  es quererse bien.
                </p>
                <p>
                  Deseo que este año te encuentre riendo fuerte, soñando en grande y rodeada de gente que te quiera
                  bien. Que nunca te falten canciones que te ericen la piel ni días que se sientan como tu parte
                  favorita de una canción de BTS.
                </p>
                <p>
                  Así que cierra los ojos un segundo y pide algo enorme.
                </p>
                <p className="ms-paper__wish">Feliz cumpleaños, Decsy.</p>
              </div>

              <div className="ms-paper__footer">
                <div className="ms-paper__signature">
                  Con todo mi cariño,
                  <span>BORAHAE</span>
                </div>
                <div className="ms-paper__seal" aria-label="Sello con una D y un corazón">
                  <span>D</span>
                  <HeartIcon />
                </div>
              </div>

              <span className="ms-paper__corner" aria-hidden="true">✦</span>
            </article>
          </Reveal>
        </section>

        <section className="ms-section ms-store" id="playlist">
          <Reveal className="ms-store__head">
            <span className="ms-eyebrow">
              <NoteIcon />
              El estante de canciones
            </span>
            <h2 className="ms-title">
              Cinco temas,
              <br />
              <em>un truco de magia.</em>
            </h2>
            <p className="ms-lead">
              Cinco canciones, cinco iniciales. Dynamite, Epiphany, Come Over, Super Tuna y Your Eyes Tell forman,
              letra a letra, tu nombre: <strong className="ms-store__spell">D·E·C·S·Y</strong>.
            </p>
          </Reveal>

          <Reveal className="ms-decsy">
            <div className="ms-decsy__row">
              {tracks.map((track) => (
                <div className="ms-decsy__col" key={track.title}>
                  <span className="ms-decsy__letter">{track.initial}</span>
                  <span className="ms-decsy__song">{track.title}</span>
                </div>
              ))}
            </div>
            <span className="ms-decsy__caption">D · E · C · S · Y — las iniciales de tu nombre</span>
          </Reveal>

          <div className="ms-tracks">
            {tracks.map((track, index) => (
              <Reveal className="ms-track" delay={index * 70} key={track.title}>
                <span className="ms-track__letter" aria-hidden="true">{track.initial}</span>
                <div className="ms-track__body">
                  <span className="ms-track__tag">{track.number} · {track.tag}</span>
                  <h3 className="ms-track__title">{track.title}</h3>
                  <p className="ms-track__text">{track.text}</p>
                  <span className="ms-track__line">“{track.line}”</span>
                </div>
                <span className="ms-track__note" aria-hidden="true">♪</span>
              </Reveal>
            ))}
          </div>

          <Reveal className="ms-store__cta" delay={120}>
            <a
              className="ms-button ms-button--primary"
              href={PLAYLIST_URL}
              target="_blank"
              rel="noreferrer noopener"
            >
              Abrir la playlist en YouTube Music
              <ArrowIcon />
            </a>
          </Reveal>
        </section>

        <section className="ms-section ms-wish" id="deseo">
          <Reveal className="ms-wish__panel">
            <div className="ms-wish__copy">
              <span className="ms-eyebrow">
                <StarIcon />
                Cierra los ojos
              </span>
              <h2 className="ms-title">
                Pide tu deseo,
                <br />
                <em>Decsy.</em>
              </h2>
              <p className="ms-lead">
                Tres velitas, un deseo enorme y todo el morado del mundo. Cuando estés lista, pide algo que te haga
                sonreír solo de pensarlo. La tienda se encarga del resto.
              </p>

              <button
                className={`ms-wish__button ${wishMade ? 'ms-wish__button--again' : ''}`}
                type="button"
                onClick={handleWish}
              >
                {wishMade ? <ResetIcon /> : <FlameIcon />}
                {wishMade ? 'Encender otra vez' : 'Soplar las velas'}
              </button>

              <p className="ms-wish__status" aria-live="polite">
                {wishMade
                  ? 'Deseo concedido. Ojalá se cumpla antes del próximo comeback.'
                  : 'Las velitas están encendidas. Pide algo bonito.'}
              </p>

              <div className={`ms-wish__reveal ${wishMade ? 'ms-wish__reveal--visible' : ''}`} aria-live="polite">
                <span className="ms-wish__reveal-star">✦</span>
                <p>
                  Que este año te traiga más risas que canciones en tu playlist, más flores que días grises y todo lo
                  bonito que mereces. Y sí, también un concierto de BTS.
                </p>
              </div>
            </div>

            <div className="ms-wish__cake">
              <span className="ms-wish__halo" aria-hidden="true" />
              <Cake isBlown={wishMade} />
              <span className="ms-wish__caption">three candles · one wish</span>
            </div>
          </Reveal>
        </section>

        <section className="ms-outro" aria-labelledby="outro-title">
          <Reveal className="ms-outro__inner">
            <span className="ms-outro__star" aria-hidden="true">✦</span>
            <p className="ms-eyebrow">La tienda nunca cierra del todo</p>
            <h2 className="ms-outro__title" id="outro-title">
              <span>Feliz cumpleaños,</span>
              Decsy
            </h2>
            <p className="ms-outro__text">
              Que nunca te falten canciones bonitas, tulipanes morados ni personas que te quieran bien. Vuelve cuando
              quieras: aquí siempre habrá un frasco de luz con tu nombre.
            </p>
            <p className="ms-outro__quote">“So show me, I&apos;ll show you.”</p>
            <a className="ms-button ms-button--ghost ms-outro__button" href="#inicio">
              Volver a entrar
              <ArrowIcon />
            </a>
            <div className="ms-outro__sign">
              <span>BTS</span> <sup>7</sup> <span className="ms-outro__dot">·</span> BORAHAE
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="ms-footer">
        <span>Hecho con cariño, magia y un poquito de morado.</span>
        <span>para Decsy · {new Date().getFullYear()}</span>
      </footer>

      <Confetti burst={confettiBurst} />
      <MusicPlayer />
    </div>
  )
}
