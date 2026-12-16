import { useState } from 'react'
import './App.css'

const Arrow = () => <span aria-hidden="true">↗</span>

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Winter Winning Camp home">
          <span className="brand-mark">W<span>W</span></span>
          <span>WINTER<br />WINNING CAMP</span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">
          {menuOpen ? 'Close' : 'Menu'} <span>{menuOpen ? '−' : '+'}</span>
        </button>
        <nav className={menuOpen ? 'navigation open' : 'navigation'} aria-label="Main navigation">
          <a href="#experience" onClick={() => setMenuOpen(false)}>The experience</a>
          <a href="#program" onClick={() => setMenuOpen(false)}>Program</a>
          <a href="#community" onClick={() => setMenuOpen(false)}>Our people</a>
          <a className="nav-cta" href="#apply" onClick={() => setMenuOpen(false)}>Apply now <Arrow /></a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> A WINTER CAMP FOR WHAT'S NEXT</div>
          <h1>Make this<br />winter <em>count.</em></h1>
          <p className="hero-description">A week away from the ordinary. Build bold ideas, find your people, and come back ready to make things happen.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#apply">Find your place <Arrow /></a>
            <a className="text-link" href="#experience">Explore the camp <span>↓</span></a>
          </div>
          <div className="hero-note"><span className="note-icon">✳</span><span>ONE WEEK. BIG ENERGY.<br /><strong>YOUR WINTER, REIMAGINED.</strong></span></div>
        </div>
        <div className="hero-art" role="img" aria-label="Snowy mountain landscape at sunset">
          <div className="sun" />
          <div className="mountain mountain-back" />
          <div className="mountain mountain-front" />
          <div className="snow-line" />
          <div className="art-caption"><span>01 / 03</span><span>FIND YOUR NORTH</span><span>↗</span></div>
          <div className="art-stamp">GO<br />FURTHER<span>✳</span></div>
        </div>
        <div className="hero-bottom"><span>FOR THE CURIOUS. THE COURAGEOUS. THE IN-BETWEEN.</span><span>WINTER '26 — APPLICATIONS OPEN</span></div>
      </section>

      <section className="intro" id="experience">
        <div className="section-label"><span>01</span> THE GOOD KIND OF COLD</div>
        <div className="intro-content"><h2>Big mountains.<br /><em>Bigger possibilities.</em></h2><div><p>Trade the scroll for the slope. At Winter Winning Camp, you’ll chase fresh air, fresh ideas, and the kind of friendships that stick around long after the snow melts.</p><a className="text-link" href="#program">Get to know the camp <span>→</span></a></div></div>
      </section>

      <section className="program" id="program">
        <div className="program-top"><div className="section-label"><span>02</span> A WEEK THAT STAYS WITH YOU</div><p>Come for the adventure.<br />Leave with a new point of view.</p></div>
        <div className="program-grid">
          <article className="program-card card-snow"><span className="card-number">01 / OUTSIDE</span><div className="card-symbol">↟</div><h3>Room to<br />roam.</h3><p>Mountain mornings, snow-dusted trails, and space to breathe.</p><a href="#apply" aria-label="Explore outdoor adventures">↗</a></article>
          <article className="program-card card-ideas"><span className="card-number">02 / IDEAS</span><div className="card-symbol">✳</div><h3>Make some<br />noise.</h3><p>Hands-on challenges that turn what-ifs into let's-go.</p><a href="#apply" aria-label="Explore creative challenges">↗</a></article>
          <article className="program-card card-people" id="community"><span className="card-number">03 / PEOPLE</span><div className="card-symbol">⌁</div><h3>Your kind<br />of people.</h3><p>Meet the crew who’ll cheer you on, and challenge you too.</p><a href="#apply" aria-label="Meet the camp community">↗</a></article>
        </div>
      </section>

      <section className="apply" id="apply"><div className="section-label"><span>03</span> YOUR NEXT CHAPTER</div><div className="apply-body"><h2>There's a place<br />for <em>you</em> here.</h2><div><p>Bring your curiosity. We’ll take care of the rest. Applications for Winter ’26 are open now.</p><a className="button button-light" href="mailto:hello@winterwinning.camp">Start your application <Arrow /></a></div></div><div className="apply-decoration">WWC<span>✳</span></div></section>

      <footer><a className="brand footer-brand" href="#home"><span className="brand-mark">W<span>W</span></span><span>WINTER<br />WINNING CAMP</span></a><span>MADE FOR THE MOMENTS THAT MOVE YOU.</span><a href="mailto:hello@winterwinning.camp">SAY HELLO <Arrow /></a><small>© 2026 WINTER WINNING CAMP</small></footer>
    </main>
  )
}

export default App
