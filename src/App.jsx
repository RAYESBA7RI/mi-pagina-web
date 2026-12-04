import './App.css';

const categories = [
  {
    name: 'Fruits & légumes',
    detail: 'Le meilleur du jardin, au fil des saisons.',
    image:
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=85',
    alt: 'Étal coloré de fruits et légumes frais',
    className: 'category-card--produce',
  },
  {
    name: 'Épicerie naturelle',
    detail: 'Des essentiels simples pour tous les jours.',
    image:
      'https://images.unsplash.com/photo-1608198093002-ad4e005484c1?auto=format&fit=crop&w=900&q=85',
    alt: 'Pain artisanal fraîchement préparé',
    className: 'category-card--pantry',
  },
  {
    name: 'Boissons & bien-être',
    detail: 'De quoi prendre soin de soi en douceur.',
    image:
      'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85',
    alt: 'Bol coloré de fruits et ingrédients naturels',
    className: 'category-card--wellness',
  },
];

function LeafMark() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className="brand-mark">
      <path
        d="M32.8 7.2C19.2 7.6 9.5 11.6 8 21.1c-.8 5.2 2.5 9.2 7.2 9.2 9.5 0 15.9-10.2 17.6-23.1Z"
        fill="currentColor"
      />
      <path d="M10 32c5.4-8.8 11.6-13.8 19.2-18" fill="none" stroke="#f8f6ef" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3.5 10h12m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function App() {
  return (
    <>
      <div className="announcement">
        <span>Le goût des bonnes choses, tout simplement.</span>
      </div>
      <header className="site-header">
        <a className="brand" href="#accueil" aria-label="Bio Nature Alimentation, accueil">
          <LeafMark />
          <span className="brand-name">
            <strong>BIO NATURE</strong>
            <small>ALIMENTATION</small>
          </span>
        </a>
        <nav className="main-nav" aria-label="Navigation principale">
          <a href="#selection">Notre sélection</a>
          <a href="#engagements">Notre approche</a>
          <a href="#contact">Nous trouver</a>
        </nav>
        <a className="header-link" href="#selection">
          Découvrir <ArrowIcon />
        </a>
      </header>

      <main>
        <section className="hero" id="accueil">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Bien manger, naturellement</p>
            <h1>La nature a<br />tant de <em>bon.</em></h1>
            <p className="hero-description">
              Notre huile d’argan 100 % naturelle prend soin de votre beauté et de votre santé, avec des bienfaits pour la peau, les cheveux et le bien-être général.
            </p>
            <a className="button button--dark" href="#selection">
              Explorer la sélection <ArrowIcon />
            </a>
            <div className="hero-note">
              <span className="note-sparkle">✳</span>
              <span>Du bon, du beau, du naturel.</span>
            </div>
          </div>
          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1500&q=90"
              alt="Légumes frais et colorés sur un étal de marché"
            />
            <div className="image-caption">
              <span className="caption-dot" />
              <span>La fraîcheur au naturel</span>
            </div>
            <div className="round-stamp" aria-label="Le goût des bonnes choses">
              <span>LE GOÛT DES</span>
              <strong>bonnes<br />choses</strong>
              <span>DEPUIS TOUJOURS</span>
            </div>
          </div>
          <span className="hero-index">01 — 03</span>
        </section>

        <section className="values" aria-label="Nos valeurs">
          <div className="value-item">
            <span className="value-icon">✳</span>
            <span><strong>Le naturel d’abord</strong><small>Des choix qui ont du sens</small></span>
          </div>
          <div className="value-item">
            <span className="value-icon value-icon--sun">☼</span>
            <span><strong>La saison en tête</strong><small>Au rythme des récoltes</small></span>
          </div>
          <div className="value-item">
            <span className="value-icon value-icon--heart">♡</span>
            <span><strong>Le plaisir surtout</strong><small>Pour les petits et grands jours</small></span>
          </div>
        </section>

        <section className="selection section-wrap" id="selection">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span /> À découvrir</p>
              <h2>La nature dans<br /><em>tous ses états.</em></h2>
            </div>
            <p className="section-intro">
              Des indispensables du quotidien aux petites trouvailles qui
              changent tout, faites place aux bons produits.
            </p>
          </div>
          <div className="category-grid">
            {categories.map((category, index) => (
              <a
                className={`category-card ${category.className}`}
                href="#contact"
                key={category.name}
              >
                <img src={category.image} alt={category.alt} loading="lazy" />
                <span className="category-number">0{index + 1}</span>
                <span className="category-info">
                  <span>
                    <strong>{category.name}</strong>
                    <small>{category.detail}</small>
                  </span>
                  <span className="category-arrow"><ArrowIcon /></span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="story" id="engagements">
          <div className="story-image">
            <img
              src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=85"
              alt="Repas frais préparé avec des ingrédients de saison"
              loading="lazy"
            />
            <span className="story-image-label">La simplicité<br />a du goût.</span>
          </div>
          <div className="story-copy">
            <p className="eyebrow"><span /> Notre philosophie</p>
            <h2>Un peu plus<br />près de <em>la nature.</em></h2>
            <p>
              Bien choisir ce que l’on mange, c’est aussi prendre le temps de
              savourer. Nous croyons aux ingrédients simples, aux goûts francs
              et au plaisir de découvrir.
            </p>
            <a className="text-link" href="#contact">En savoir plus <ArrowIcon /></a>
            <span className="story-decoration" aria-hidden="true">B·N</span>
          </div>
        </section>

        <section className="contact-banner" id="contact">
          <div>
            <p className="eyebrow"><span /> À bientôt</p>
            <h2>La bonne nature<br /><em>vous attend.</em></h2>
          </div>
          <a className="button button--light" href="#accueil">
            Revenir en haut <ArrowIcon />
          </a>
          <span className="banner-leaf" aria-hidden="true">✳</span>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand brand--footer" href="#accueil">
          <LeafMark />
          <span className="brand-name">
            <strong>BIO NATURE</strong>
            <small>ALIMENTATION</small>
          </span>
        </a>
        <p>Le goût des bonnes choses, tout simplement.</p>
        <span className="copyright">© {new Date().getFullYear()} Bio Nature Alimentation</span>
      </footer>
    </>
  );
}

export default App;
