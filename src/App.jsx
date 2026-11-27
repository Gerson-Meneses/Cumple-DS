import { useState } from 'react'
import Bunny from './components/Bunny.jsx'
import Cake from './components/Cake.jsx'
import Confetti from './components/Confetti.jsx'
import Reveal from './components/Reveal.jsx'
import Sparkles from './components/Sparkles.jsx'
import TulipField from './components/TulipField.jsx'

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

function StarIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 2.8c.6 4.6 2.6 6.6 7.2 7.2-4.6.6-6.6 2.6-7.2 7.2-.6-4.6-2.6-6.6-7.2-7.2 4.6-.6 6.6-2.6 7.2-7.2Z" fill="currentColor" />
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

const marqueeItems = [
  'Feliz cumpleaños, Decsy',
  'BORAHAE',
  'BTS · 7',
  'Tulipanes morados',
  'Jungkook bias',
  'Un día para brillar',
]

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
    <div className="page" id="inicio">
      <div className="aurora" aria-hidden="true">
        <span className="aurora__orb aurora__orb--one" />
        <span className="aurora__orb aurora__orb--two" />
        <span className="aurora__orb aurora__orb--three" />
      </div>
      <Sparkles />
      <TulipField />

      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Volver al inicio">
          <span className="brand__mark">D</span>
          <span className="brand__text">
            para Decsy
            <small>feliz cumpleaños</small>
          </span>
        </a>

        <nav className="topbar__nav" aria-label="Navegación principal">
          <a href="#carta">Carta</a>
          <a href="#deseo">Deseo</a>
        </nav>

        <span className="topbar__pill">
          <span />
          BORAHAE
        </span>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__grid">
            <div className="hero__copy">
              <div className="eyebrow hero__eyebrow">
                <StarIcon />
                Un día hecho para celebrarte
              </div>

              <h1 className="hero__title" id="hero-title">
                <span className="hero__kicker">Feliz cumpleaños,</span>
                <span className="hero__name-row">
                  <span className="hero__name">Decsy</span>
                  <span className="hero__title-heart" aria-hidden="true">
                    <HeartIcon />
                  </span>
                </span>
              </h1>

              <p className="hero__lead">
                Hoy el mundo amanece un poquito más morado. Preparé este rincón con tulipanes, estrellas y una carta
                que llevaba tiempo queriendo escribirte.
              </p>

              <div className="hero__actions">
                <a className="button button--primary" href="#carta">
                  Abrir mi carta
                  <ArrowIcon />
                </a>
                <a className="button button--ghost" href="#deseo">
                  <StarIcon />
                  Pedir un deseo
                </a>
              </div>

              <div className="hero__meta" aria-label="Detalles de la sorpresa">
                <span className="chip">
                  <span className="chip__dot" />
                  BTS <sup>7</sup>
                </span>
                <span className="chip">Jungkook bias</span>
                <span className="chip">Morado forever</span>
              </div>
            </div>

            <div className="hero__visual">
              <span className="hero__ring hero__ring--one" aria-hidden="true" />
              <span className="hero__ring hero__ring--two" aria-hidden="true" />

              <article className="bias-card" aria-label="Tarjeta inspirada en Jeon Jungkook">
                <div className="bias-card__top">
                  <span className="bias-card__label">THE BIAS · 07</span>
                  <span className="bias-card__korean">보라해</span>
                </div>

                <div className="bias-card__portrait">
                  <span className="bias-card__monogram" aria-hidden="true">
                    JK
                  </span>
                  <span className="bias-card__sparkle bias-card__sparkle--one" aria-hidden="true">✦</span>
                  <span className="bias-card__sparkle bias-card__sparkle--two" aria-hidden="true">✦</span>
                  <Bunny />
                </div>

                <div className="bias-card__bottom">
                  <div>
                    <span className="bias-card__role">BUNNY · MAIN VOCAL</span>
                    <strong className="bias-card__name">Jeon Jungkook</strong>
                  </div>
                  <span className="bias-card__borahae">borahae</span>
                </div>

                <span className="bias-card__sticker">BIAS SUPREMO</span>
              </article>

              <span className="float-note float-note--one">EUPHORIA EN REPEAT</span>
              <span className="float-note float-note--two">modo fan: activado</span>
              <span className="hero__badge">hecho para Decsy</span>
            </div>
          </div>

          <div className="hero__scroll" aria-hidden="true">
            <span>Desliza para descubrir</span>
            <span className="hero__scroll-line" />
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[0, 1].map((copy) => (
              <div className="marquee__group" key={copy}>
                {marqueeItems.map((item, index) => (
                  <span className={`marquee__item ${index % 3 === 1 ? 'marquee__item--outline' : ''}`} key={`${copy}-${item}`}>
                    {item}
                    <span className="marquee__star">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="section letter-section" id="carta">
          <Reveal className="letter-intro">
            <div className="eyebrow">
              <StarIcon />
              Carta abierta
            </div>
            <h2 className="section-title">
              Un pedacito de todo
              <br />
              <em>lo bonito que mereces.</em>
            </h2>
            <p className="letter-intro__text">
              Esta página no cabe en una caja, así que la llené de tulipanes, estrellas y palabras que se quedan
              cortas. Ponte cómoda, imagine que suena tu canción favorita y quédate un ratito.
            </p>

            <div className="aside-quote">
              <span className="aside-quote__mark">“</span>
              <p>Hay personas que llegan como una canción favorita: sin avisar, y de pronto todo suena mejor.</p>
              <span className="aside-quote__caption">TÚ, SIEMPRE TÚ</span>
            </div>

            <div className="wish-chips" aria-label="Mis deseos para ti">
              <span className="wish-chip">más risas</span>
              <span className="wish-chip">más música</span>
              <span className="wish-chip">más tulipanes</span>
              <span className="wish-chip">más morado</span>
            </div>
          </Reveal>

          <Reveal className="letter-wrap" delay={140}>
            <article className="letter">
              <div className="letter__header">
                <span className="letter__monogram">D</span>
                <div className="letter__heading">
                  <span className="letter__meta">PARA DECSY</span>
                  <span className="letter__meta letter__meta--soft">CON TODO MI CARIÑO</span>
                </div>
                <span className="letter__heart">
                  <HeartIcon />
                </span>
              </div>

              <div className="letter__body">
                <p className="letter__hello">Decsy,</p>
                <p>
                  Si pudiera envolver todo lo que te deseo, no alcanzaría el papel. Así que empecé por lo esencial:
                  deseo que seas muy, muy feliz.
                </p>
                <p>
                  Deseo que este nuevo año te encuentre riendo fuerte, soñando en grande y rodeada de gente que te
                  quiera bien. Que nunca te falten tulipanes morados, canciones que te ericen la piel ni días que se
                  sientan como tu parte favorita de una canción de BTS.
                </p>
                <p>
                  Y si algún día se pone gris, recuerda esto: eres valiente, eres luz y eres muchísimo más de lo que a
                  veces crees. No tienes que ser perfecta para ser absolutamente increíble.
                </p>
                <p>
                  Hoy sopla las velas, pide un deseo enorme y déjate querer. Porque celebrarte es mi plan favorito.
                </p>
                <p className="letter__wish">Feliz cumpleaños, Decsy.</p>
              </div>

              <div className="letter__footer">
                <div className="letter__signature">
                  Con todo mi cariño,
                  <span>BORAHAE</span>
                </div>
                <div className="letter__seal" aria-label="Sello con una D y un corazón">
                  <span>D</span>
                  <HeartIcon />
                </div>
              </div>

              <span className="letter__corner" aria-hidden="true">✦</span>
            </article>
          </Reveal>
        </section>

        <section className="section wish-section" id="deseo">
          <Reveal className="wish-panel">
            <div className="wish-copy">
              <div className="eyebrow">
                <StarIcon />
                Cierra los ojos
              </div>
              <h2 className="section-title">
                Sopla las velas,
                <br />
                <em>Decsy.</em>
              </h2>
              <p className="wish-copy__text">
                Tres velitas, un deseo enorme y todo el morado del mundo. Cuando estés lista, pide algo que te haga
                sonreír solo de pensarlo.
              </p>

              <button className={`wish-button ${wishMade ? 'wish-button--again' : ''}`} type="button" onClick={handleWish}>
                {wishMade ? <ResetIcon /> : <FlameIcon />}
                {wishMade ? 'Encender otra vez' : 'Soplar las velas'}
              </button>

              <p className="wish-status" aria-live="polite">
                {wishMade ? 'Deseo concedido. Ojalá se cumpla hasta el concierto de BTS.' : 'Las velitas están encendidas. Pide algo bonito.'}
              </p>

              <div className={`wish-reveal ${wishMade ? 'wish-reveal--visible' : ''}`} aria-live="polite">
                <span className="wish-reveal__star">✦</span>
                <p>
                  Que este año te traiga más risas que canciones en tu playlist, más flores que días grises y todo lo
                  bonito que mereces. Y sí, también un concierto de BTS.
                </p>
              </div>
            </div>

            <div className="wish-cake">
              <span className="wish-cake__halo" aria-hidden="true" />
              <Cake isBlown={wishMade} />
              <span className="wish-cake__caption">three candles · one big wish</span>
            </div>
          </Reveal>
        </section>

        <section className="outro" aria-labelledby="outro-title">
          <Reveal className="outro__inner">
            <span className="outro__star" aria-hidden="true">✦</span>
            <p className="eyebrow">Y ahora, el final más bonito</p>
            <h2 className="outro__title" id="outro-title">
              <span>Feliz cumpleaños,</span>
              Decsy
            </h2>
            <p className="outro__text">
              Que nunca te falten canciones bonitas, tulipanes morados ni personas que te quieran bien. El mundo es
              mucho más divertido contigo en él.
            </p>
            <a className="button button--ghost outro__button" href="#inicio">
              Volver a empezar
              <ArrowIcon />
            </a>
            <div className="outro__signature">
              <span>BTS</span> <sup>7</sup> <span className="outro__dot">·</span> BORAHAE
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="footer">
        <span>Hecho con cariño, tulipanes y un poquito de morado.</span>
        <span>para Decsy · {new Date().getFullYear()}</span>
      </footer>

      <Confetti burst={confettiBurst} />
    </div>
  )
}
