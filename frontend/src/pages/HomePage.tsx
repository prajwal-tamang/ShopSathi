export function HomePage() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="/" aria-label="ShopSathi home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M6.5 9V7.3a5.5 5.5 0 0 1 11 0V9M5 8.5h14l-1 11H6l-1-11Z" /><path d="M12 13v2.5" /></svg>
            </span>
            <span>Shop<span>Sathi</span></span>
          </a>

          <button className="location" type="button">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
            <span><small>Shopping in</small><strong>Kathmandu, Nepal</strong></span>
          </button>

          <label className="search">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg>
            <input aria-label="Search products" placeholder="Search for products, shops and more..." />
          </label>

          <nav className="header-actions" aria-label="Account actions">
            <button type="button" aria-label="Wishlist">
              <svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" /></svg>
            </button>
            <button type="button" aria-label="Account">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5" /><path d="M5.5 20c.7-4 3-6 6.5-6s5.8 2 6.5 6" /></svg>
            </button>
            <button type="button" aria-label="Shopping bag">
              <svg viewBox="0 0 24 24"><path d="M6 9h12l1 11H5L6 9Z" /><path d="M9 9V7a3 3 0 0 1 6 0v2" /></svg>
            </button>
          </nav>

          <button className="customer-button" type="button">Customer <svg viewBox="0 0 24 24"><path d="m8 10 4 4 4-4" /></svg></button>
        </div>
      </header>

      <nav className="category-nav" aria-label="Main categories">
        <div className="category-nav-inner">
          <div className="category-links">
            <a className="active" href="#categories">
              <svg viewBox="0 0 24 24"><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" /></svg>
              All categories
            </a>
            <a href="#groceries">Groceries</a>
            <a href="#home">Home &amp; Living</a>
            <a href="#electronics">Electronics</a>
            <a href="#bakery">Bakery &amp; Food</a>
            <a href="#fashion">Fashion</a>
            <a href="#beauty">Beauty &amp; Care</a>
          </div>
          <a className="nearby-link" href="#nearby">Nearby shops <svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7" /></svg></a>
        </div>
      </nav>

      <main className="page-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow"><span /> Made for your neighbourhood</p>
            <h1 id="hero-title">Shop local.<br />Feel at home.</h1>
            <p className="hero-copy">Discover the best of your neighbourhood. Shop everyday essentials and hidden gems from local stores across Nepal.</p>
            <div className="hero-actions">
              <button className="primary-button" type="button">Explore marketplace <svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7" /></svg></button>
              <button className="secondary-button" type="button">
                <span className="pin-icon"><svg viewBox="0 0 24 24"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2" /></svg></span>
                <span>Find nearby<br />shops</span>
              </button>
            </div>
          </div>
        </section>

        <section className="shops-section" id="nearby">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Discover local</p>
              <h2>Shops near you</h2>
              <p>Explore independent retailers around Kathmandu.</p>
            </div>
            <a href="#all-shops">View all shops <svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7" /></svg></a>
          </div>

          <div className="shop-grid">
            <ShopCard
              image="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=500&q=82"
              name="Green Basket"
              description="Fresh produce & groceries"
              rating="4.9"
              location="Thamel · 0.8 km"
            />
            <ShopCard
            image="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=500&q=82"
              name="The Craft Courtyard"
              description="Handmade goods & home decor"
              rating="4.8"
              location="Patan · 2.4 km"
            />
            <ShopCard
              image="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=500&q=82"
              name="Techmandu"
              description="Electronics & accessories"
              rating="4.7"
              location="New Road · 1.2 km"
            />
            <ShopCard
              image="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=82"
              name="Himalayan Bakehouse"
              description="Artisan breads & pastries"
              rating="4.9"
              location="Jhamsikhel · 3.1 km"
            />
          </div>
        </section>

        <section className="categories-section" id="categories">
          <div className="section-heading category-heading">
            <div>
              <h2>Shop by category</h2>
              <p>Find just what you're looking for.</p>
            </div>
            <a href="#all-categories">View all <svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7" /></svg></a>
          </div>
          <div className="category-grid">
            <CategoryCard icon="leaf" label="Groceries" />
            <CategoryCard icon="cup" label="Home & Living" />
            <CategoryCard icon="monitor" label="Electronics" />
            <CategoryCard icon="bag" label="Bakery & Food" />
            <CategoryCard icon="shirt" label="Fashion" />
            <CategoryCard icon="sparkle" label="Beauty & Care" />
          </div>
        </section>
      </main>
    </div>
  )
}

type ShopCardProps = {
  image: string
  name: string
  description: string
  rating: string
  location: string
}

function ShopCard({ image, name, description, rating, location }: ShopCardProps) {
  return (
    <article className="shop-card">
      <img src={image} alt="" />
      <div className="shop-card-body">
        <div className="shop-card-title">
          <h3>{name}</h3>
          <span className="rating"><svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" /></svg>{rating}</span>
        </div>
        <p>{description}</p>
        <div className="shop-location"><svg viewBox="0 0 24 24"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2" /></svg>{location}</div>
      </div>
    </article>
  )
}

function CategoryCard({ icon, label }: { icon: string; label: string }) {
  return (
    <a className="category-card" href={`#${label.toLowerCase().replaceAll(' ', '-')}`}>
      <span className="category-icon">
        {icon === 'leaf' && <svg viewBox="0 0 24 24"><path d="M20 4C11 4 5 8 5 14c0 3 2 5 5 5 6 0 10-6 10-15Z" /><path d="M4 21c3-6 7-9 12-12" /></svg>}
        {icon === 'cup' && <svg viewBox="0 0 24 24"><path d="M4 7h13v7a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6V7Z" /><path d="M17 9h2a3 3 0 0 1 0 6h-2" /></svg>}
        {icon === 'monitor' && <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="13" rx="1" /><path d="M8 21h8M12 17v4" /></svg>}
        {icon === 'bag' && <svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>}
        {icon === 'shirt' && <svg viewBox="0 0 24 24"><path d="m8 4-5 3 3 5 2-1v9h8v-9l2 1 3-5-5-3-2 2h-4L8 4Z" /></svg>}
        {icon === 'sparkle' && <svg viewBox="0 0 24 24"><path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z" /><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" /></svg>}
      </span>
      <span>{label}</span>
    </a>
  )
}
