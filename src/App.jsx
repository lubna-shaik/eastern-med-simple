import { useEffect, useState } from 'react';
import { translate } from './i18n';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Truck,
  X
} from 'lucide-react';

import {
  categories,
  products,
  categoryData,
  getCategoryBySlug
} from './products';

const COMPANY_EMAIL = 'info@easternmedsupplies.com';
const COMPANY_PHONE = '+966 13 891 9092';
const DETAILED_CATEGORIES = new Set(categories.slice(0, 4));
const CATEGORY_GALLERY_IMAGES = {
  'Medical Disposables': ['/images/MD2.webp', '/images/MD3.webp', '/images/MD4.jpg', '/images/MD5.jpg'],
  'Emergency Medical Products and Supplies': ['/images/em2.jpg', '/images/em3.avif', '/images/em4.webp', '/images/em5.avif'],
  'Hospital Scrubs and Linens': ['/images/ho2.webp', '/images/ho3.png', '/images/ho4.jpg', '/images/ho5.webp'],
  'Blood Collection Tubes': ['/images/bl1.webp', '/images/bl2.webp', '/images/bl3.avif', '/images/bl4.webp'],
};


// ---------------------------------------------------------
// BRAND
// ---------------------------------------------------------

function Brand({ language }) {
  const t = (text) => translate(text, language);
  return (
    <a
      className="brand"
      href="#home"
      aria-label={t("Eastern Medical Supplies home")}
    >
      <img src="/New_logo.jpeg" alt={t("Eastern Medical Supplies")} />
      <span>
        <b>{t("Eastern Medical Supplies")}</b>
        <small>{t("Better Supplies. Healthier Tomorrow.")}</small>
      </span>
    </a>
  );
}


// ---------------------------------------------------------
// PRODUCT CARD
// ---------------------------------------------------------

function ProductCard({ product, language }) {
  const t = (text) => translate(text, language);
  return (
    <article className="product-card">
      <div className="product-img">
        <img src={product.image} alt={t(product.name)} />
      </div>

      <div className="product-body">
        <span>{t(product.category)}</span>

        <h3>{t(product.name)}</h3>

        <p>{t(product.description)}</p>

        <a
          className="btn outline"
          href={`mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(
            t('Product enquiry: ') + t(product.name)
          )}`}
        >
          {t("Enquire")} <Mail size={16} />
        </a>
      </div>
    </article>
  );
}


// ---------------------------------------------------------
// PRODUCTS HOME PAGE
// ---------------------------------------------------------

function ProductsPage({ initialExpandedCategory = null, language }) {
  const t = (text) => translate(text, language);
  const [expandedCategory, setExpandedCategory] = useState(initialExpandedCategory);
  return (
    <section className="section products-page">
      <div className="container">

        <div className="section-head reveal">
          <p className="eyebrow">{t("Product Catalogue")}</p>

          <h2>{t("Explore Our Product Categories")}</h2>

          <p>
            {t("Browse our healthcare product categories and explore the products available within each range.")}

          </p>
        </div>


        <div className="category-grid">

          {categories.map((category) => {

            const data = categoryData[category];
            const hasProducts = products.some(product => product.category === category && product.name?.trim());
            const hasDetailPage = DETAILED_CATEGORIES.has(category);
            const slug = data?.slug || category.toLowerCase().replace(/[^a-z0-9]+/g, '-');
            const cardContent = <>

                <div className="category-image">

                  <img
                    src={
                      data?.image ||
                      'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1000&q=80'
                    }
                    alt={t(category)}
                  />

                </div>

                <div className="category-content">

                  <h3>{t(category)}</h3>

                  {(hasDetailPage || hasProducts) && <span>{hasDetailPage ? t("View Products") : expandedCategory === category ? t("Hide Products") : t("View Products")}<ArrowRight size={16} /></span>}

                </div>

            </>;

            return hasDetailPage ? (
              <a key={category} href={`#products/${slug}`} className="category-card reveal">{cardContent}</a>
            ) : hasProducts ? (
              <button key={category} type="button" className="category-card category-toggle reveal"
                aria-expanded={expandedCategory === category} aria-controls={`inline-products-${slug}`}
                onClick={() => setExpandedCategory(current => current === category ? null : category)}>
                {cardContent}
              </button>
            ) : (
              <article key={category} className="category-card reveal">{cardContent}</article>
            );

          })}

        </div>

        {expandedCategory && !DETAILED_CATEGORIES.has(expandedCategory) && (() => {
          const names = products.filter(product => product.category === expandedCategory);
          const slug = categoryData[expandedCategory]?.slug || expandedCategory.toLowerCase().replace(/[^a-z0-9]+/g, '-');
          return <section className="inline-category-products" id={`inline-products-${slug}`} aria-live="polite">
            <div className="inline-category-heading">
              <h3>{t(expandedCategory)}</h3>
              <button type="button" className="inline-category-collapse" onClick={() => setExpandedCategory(null)} aria-label={`${t("Collapse")} ${t(expandedCategory)}`}>{t("Close")} <X size={15} /></button>
            </div>
            {names.length > 0 && <ul>{names.map(product => <li key={product.id}>{t(product.name)}</li>)}</ul>}
          </section>;
        })()}

      </div>
    </section>
  );
}


// ---------------------------------------------------------
// CATEGORY PAGE
// ---------------------------------------------------------

function CategoryPage({ category, language }) {
  const t = (text) => translate(text, language);

  const data = getCategoryBySlug(category);

  if (!data) {

    return (
      <section className="section">
        <div className="container">
          <h2>{t("Category not found")}</h2>

          <a href="#products" className="btn primary">
            {t("Back to Products")}
          </a>
        </div>
      </section>
    );

  }


  const categoryProducts = products.filter(
    product => product.category === Object.keys(categoryData)
      .find(key => categoryData[key].slug === category)
  );


  const categoryName = Object.keys(categoryData)
    .find(key => categoryData[key].slug === category);


  return (
    <section className="section category-page">

      <div className="container">

        {/* BACK BUTTON */}

        <a href="#products" className="back-link">
          ← {t("Back to Product Categories")}
        </a>


        {/* CATEGORY HERO */}

        <div className="category-hero reveal">

          <img
            src={data.image}
            alt={t(categoryName)}
          />

          <div className="category-hero-content">

            <p className="eyebrow">
              {t("Product Category")}
            </p>

            <h1>{t(categoryName)}</h1>

            <p>
              {t(data.description)}
            </p>

          </div>

        </div>


        {/* PRODUCTS */}

        <div className="category-products">

          <div className="section-head">

            <p className="eyebrow">
              {t("Products")}
            </p>

            <h2>
              {t("Products in")} {t(categoryName)}
            </h2>

          </div>


          {categoryProducts.length > 0 && (

            <div className="category-products-layout">
              <div className="category-product-list" aria-label={`${t("Products in")} ${t(categoryName)}`}>
                {categoryProducts.map(product => (
                  <a
                    className="category-product-name"
                    key={product.id}
                    href={`mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(t('Product enquiry: ') + t(product.name))}`}
                  >
                    <span>{t(product.name)}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>

              <div className="category-product-gallery" aria-label={`${t(categoryName)} ${language === "ar" ? "صور المنتجات" : "product images"}`}>
                {CATEGORY_GALLERY_IMAGES[categoryName] ? (
                  CATEGORY_GALLERY_IMAGES[categoryName].map((image, index) => (
                    <div className="category-gallery-image" key={image}>
                      <img src={image} alt={`${t(categoryName)} ${language === "ar" ? "صورة المنتج" : "product image"} ${index + 1}`} loading="lazy" />
                    </div>
                  ))
                ) : categoryProducts.slice(0, 4).map(product => (
                  <div className="category-gallery-image" key={product.id}>
                    <img src={product.image || data.image} alt={`${t(product.name)} - ${t(categoryName)}`} loading="lazy" />
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

    </section>
  );
}


function AnimatedHeroWord({ language }) {
  const t = (text) => translate(text, language);
  const words = ['Trust', 'Quality', 'Reliability', 'Excellence'].map(t);
  const [wordIndex, setWordIndex] = useState(0);
  const [displayWord, setDisplayWord] = useState(words[0]);
  const [deleting, setDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener?.('change', update);
    return () => query.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    setWordIndex(0);
    setDisplayWord(t('Trust'));
    setDeleting(false);
  }, [language]);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayWord(t('Trust'));
      return undefined;
    }
    const target = words[wordIndex];
    let timer;
    if (!deleting && displayWord.length < target.length) {
      timer = window.setTimeout(() => setDisplayWord(target.slice(0, displayWord.length + 1)), 115);
    } else if (!deleting) {
      timer = window.setTimeout(() => setDeleting(true), 1300);
    } else if (displayWord.length > 0) {
      timer = window.setTimeout(() => setDisplayWord(displayWord.slice(0, -1)), 70);
    } else {
      timer = window.setTimeout(() => {
        setWordIndex((wordIndex + 1) % words.length);
        setDeleting(false);
      }, 260);
    }
    return () => window.clearTimeout(timer);
  }, [displayWord, wordIndex, deleting, reducedMotion, language]);

  return <span className="typewriter-word" aria-label={reducedMotion ? t('Trust') : undefined} aria-live="polite">{displayWord}<span className="typewriter-cursor" aria-hidden="true" /></span>;
}


// ---------------------------------------------------------
// HOME PAGE
// ---------------------------------------------------------

function HomePage({ go, language }) {
  const t = (text) => translate(text, language);

  return (
    <>

      {/* HERO */}

      <section id="home" className="hero">

        <div className="hero-bg"></div>

        <div className="container hero-grid">

          <div className="hero-copy reveal">

            <p className="eyebrow">
              {t("Eastern Medical Supplies")}
            </p>

            <h1>{t("Healthcare Excellence, Built on ")}<em><AnimatedHeroWord language={language} />.</em></h1>

            <p className="lead">
              {t("Professional medical supplies, equipment and healthcare solutions for hospitals, clinics and institutions.")}


            </p>

            <div className="actions">

              <button
                className="btn primary"
                onClick={() => go('products')}
              >
                {t("Explore Products")}
                <ArrowRight size={18} />
              </button>

              <a
                className="btn light"
                href={`mailto:${COMPANY_EMAIL}`}
              >
                {t("Contact Us")}
                <Mail size={17} />
              </a>

            </div>

          </div>


          <div className="hero-card reveal">

            <img
              src="/assets/hero-medical.jpg"
              alt={t("Medical supplies")}
            />

            <div className="hero-badge">

              <ShieldCheck />

              <div>
                <b>{t("Healthcare-focused supply")}</b>
                <span>
                  {t("Professional service & support")}
                </span>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* SMALL PRODUCT PREVIEW */}

      <section className="section soft">

        <div className="container">

          <div className="section-head row reveal">

            <div>
              <p className="eyebrow">{t("Our Products")}</p>
              <h2>{t("Healthcare products for every need.")}</h2>
            </div>

            <a
              href="#products"
              className="btn primary"
            >
              {t("See All Products")}
              <ArrowRight size={17} />
            </a>

          </div>


        </div>

      </section>

      <section className="section home-services-preview">
        <div className="container home-services-row">
          <div><p className="eyebrow">{t("Our Services")}</p><h2>{t("Support from sourcing through delivery.")}</h2><p>{t("Explore our healthcare supply, procurement and logistics services.")}</p></div>
          <a className="btn outline" href="#services">{t("Explore Our Services")} <ArrowRight size={17} /></a>
        </div>
      </section>

    </>
  );
}

const serviceItems = [
  ['Medical Supply & Distribution', 'Coordinated supply and distribution for healthcare requirements.'],
  ['Procurement Support', 'Product sourcing and procurement coordination for institutions.'],
  ['Delivery & Logistics', 'Planned delivery and logistics coordination for orders.'],
  ['Equipment Installation', 'Setup and installation support where applicable.'],
  ['Maintenance Support', 'Product guidance and ongoing assistance.'],
  ['Institutional Healthcare Supply', 'Structured support for hospitals, clinics and institutions.']
];

function AboutPage({ language }) {
  const t = (text) => translate(text, language);
  const reasons = [
    ['Quality', 'A careful, professional approach to the products and solutions we represent.'],
    ['Reliability', 'Clear communication and dependable support throughout every enquiry.'],
    ['Customer Support', 'Responsive assistance focused on practical requirements and continuity.'],
    ['Healthcare Focus', 'An understanding of medical supply environments and priorities.'],
    ['Trusted Partnerships', 'Long-term relationships guided by transparency and shared value.'],
    ['Responsive Service', 'A clear point of contact from initial enquiry to delivery.']
  ];
  return <>
    <section className="section about-intro"><div className="container split">
      <div className="about-intro-heading reveal"><p className="eyebrow">{t("About Us")}</p><h2>{t("About Eastern Medical Supplies")}</h2></div>
      <div className="copy about-intro-copy reveal"><p>{t("Eastern Medical Supplies is focused on providing dependable medical products and healthcare supply solutions for professional and institutional requirements.")}</p><p>{t("We support hospitals, clinics and institutions with medical supplies, equipment and responsive service.")}</p></div>
    </div></section>
    <section className="section soft why-us-section"><div className="container">
      <div className="section-head reveal"><p className="eyebrow">{t("Why Eastern Medical Supplies")}</p><h2>{t("Professional service with a healthcare focus.")}</h2></div>
      <div className="cards three">{reasons.map(([title, body], i) => <article className="why-card reveal" style={{ '--card-index': i }} key={title}><span>0{i + 1}</span><ShieldCheck /><h3>{t(title)}</h3><p>{t(body)}</p></article>)}</div>
    </div></section>
    <section className="section leadership-section"><div className="container">
      <div className="section-head"><p className="eyebrow">{t("Leadership")}</p><h2>{t("Leadership")}</h2></div>
      <div className="leadership-grid">
        <article className="leader reveal" tabIndex={0}>
          <img src="/assets/leadership/ceo-ibrahim.jpeg" alt={language === "ar" ? "السيد إبراهيم سعيد الغامدي" : "Mr. Ibrahim Saeed Al Ghamdi"} />
          <h3>{language === "ar" ? "إبراهيم سعيد الغامدي" : "Mr. Ibrahim Saeed Al Ghamdi"}</h3>
          <p className="leader-role">{t("CEO")}</p>
          <div className="leader-message">
            <p>{t("At Eastern Medical Supplies, our vision is to build a trusted name in the healthcare supply industry through integrity, reliability, and an unwavering commitment to quality.")}</p>
            <p>{t("We believe that access to dependable medical products plays an important role in strengthening healthcare services.")}</p>
            <p>{t("Our long-term goal is to expand our reach, build lasting partnerships, and contribute meaningfully to better healthcare outcomes across the region and beyond.")}</p>
          </div>
        </article>
        <article className="leader reveal" tabIndex={0}>
          <img src="/assets/leadership/executive-samir.jpeg" alt={language === "ar" ? "السيد سمير أحمد شيخ" : "Mr. Samir Ahmed Shaik"} />
          <h3>{language === "ar" ? "سمير أحمد شيخ" : "Mr. Samir Ahmed Shaik"}</h3>
          <p className="leader-role">{t("Executive Director")}</p>
          <div className="leader-message">
            <p>{t("Our commitment goes beyond supplying medical products; it is about understanding the evolving needs of healthcare professionals and delivering solutions they can depend on.")}</p>
            <p>{t("Through strong customer relationships, operational excellence, and continuous improvement, we aim to provide reliable, high-quality, and cost-effective solutions.")}</p>
            <p>{t("We remain focused on strengthening our capabilities and building long-term partnerships founded on trust and service.")}</p>
          </div>
        </article>
      </div>
    </div></section>
    <section className="section soft"><div className="container">
      <div className="section-head team-section-head"><p className="eyebrow">{t("Our Team")}</p><h2>{t("Our Team")}</h2><p className="team-intro">{t("Behind every successful partnership is a team committed to excellence. At Eastern Medical Supplies, our people bring together expertise, dedication, and collaboration to ensure dependable service, meaningful customer relationships, and solutions that support better healthcare.")}</p></div>
      <div className="team-grid">
        {[
          ['Rayed Ahmed', 'Procurement Specialist'],
          ['Tutail Raza', 'Business Development Manager'],
          ['Safvan Nazeer', 'Financial Analyst'],
          ['Hamad Al Shehri', 'HR Manager']
        ].map(([name, role], index) => <article className="team-member reveal" style={{ '--stagger-index': index }} key={name}><h3>{language === "ar" ? ({"Rayed Ahmed":"رايد أحمد","Tutail Raza":"توتيل رضا","Safvan Nazeer":"صفوان نظير","Hamad Al Shehri":"حمد الشهري"}[name] || name) : name}</h3><p>{t(role)}</p></article>)}
      </div>
    </div></section>
  </>;
}

function ServicesPage({ language }) {
  const t = (text) => translate(text, language);
  return <section className="section dark"><div className="container">
    <div className="section-head reveal"><p className="eyebrow teal">{t("Our Services")}</p><h2>{t("From sourcing to supply, with clear support.")}</h2><p>{t("Practical healthcare supply services for hospitals, clinics and institutions.")}</p></div>
    <div className="cards three">{serviceItems.map(([title, body]) => <article className="service-card reveal" key={title}><Truck/><h3>{t(title)}</h3><p>{t(body)}</p></article>)}</div>
    <a className="btn light services-enquiry" href={`mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(t('Service enquiry'))}`}>{t("Contact us about our services")} <ArrowRight size={17}/></a>
  </div></section>;
}

function ContactPage({ language }) {
  const t = (text) => translate(text, language);
  return <section className="contact contact-page"><div className="container contact-grid">
    <div><p className="eyebrow teal">{t("Contact")}</p><h2>{t("Get in touch with Eastern Medical Supplies.")}</h2><p>{t("Eastern Medical Supplies provides dependable medical products and healthcare supply solutions for hospitals, clinics and institutions.")}</p><a className="btn light" href={`mailto:${COMPANY_EMAIL}`}><Mail size={17}/> {t("Contact Us")}</a></div>
      <div className="contact-box contact-info">
        <div className="contact-info-item"><MapPin/><span><small>{t("Company Address")}</small><address dir="ltr">Building No. 7759 Prince Thamer 17th Street,<br/>PO Box 9092, Al Shamaliya,<br/>Al Khobar - 34426, KSA.</address></span></div>
        <a className="contact-info-item" href={`mailto:${COMPANY_EMAIL}`}><Mail/><span><small>{t("Email:")}</small><bdi dir="ltr">{COMPANY_EMAIL}</bdi></span></a>
        <a className="contact-info-item" href="tel:+966138919092"><Phone/><span><small>{t("Phone:")}</small><bdi dir="ltr">{COMPANY_PHONE}</bdi></span></a>
        <a className="contact-info-item" href="http://www.easternmedsupplies.com" target="_blank" rel="noreferrer"><span><small>{t("Website:")}</small>www.easternmedsupplies.com</span></a>
    </div>
  </div></section>;
}


// ---------------------------------------------------------
// MAIN APP
// ---------------------------------------------------------

function App() {

  const [menu, setMenu] = useState(false);
  const [language, setLanguage] = useState(() => localStorage.getItem('site-language') === 'ar' ? 'ar' : 'en');
  const t = (text) => translate(text, language);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('site-language', language);
    document.title = language === "ar" ? "إيسترن ميديكال سبلايز | مستلزمات أفضل، وغدٌ أكثر صحة." : "Eastern Medical Supplies | Better Supplies. Healthier Tomorrow.";
  }, [language]);

  const [route, setRoute] = useState(
    window.location.hash || '#home'
  );


  useEffect(() => {

    const handleHashChange = () => {

      setRoute(window.location.hash || '#home');

      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });

    };

    window.addEventListener(
      'hashchange',
      handleHashChange
    );

    return () =>
      window.removeEventListener(
        'hashchange',
        handleHashChange
      );

  }, []);


  useEffect(() => {
    const targets = [...document.querySelectorAll('.reveal:not(.visible)')];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach(el => el.classList.add('visible'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    targets.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [route]);


  const go = (id) => {

    setMenu(false);

    window.location.hash = id;

  };


  // -------------------------------------------------------
  // DETERMINE PAGE
  // -------------------------------------------------------

  let page;

  if (route.startsWith('#products/')) {
    const slug = route.replace(
      '#products/',
      ''
    );
    const categoryName = categories.find(name => categoryData[name]?.slug === slug);
    if (categoryName && DETAILED_CATEGORIES.has(categoryName)) {
      page = <CategoryPage category={slug} language={language} />;
    } else {
      page = <ProductsPage key={slug} initialExpandedCategory={categoryName || null} language={language} />;
    }

  } else if (route === '#products') {

    page = <ProductsPage language={language} />;

  } else if (route === '#about') {
    page = <AboutPage language={language} />;
  } else if (route === '#services') {
    page = <ServicesPage language={language} />;
  } else if (route === '#contact') {
    page = <ContactPage language={language} />;
  } else {

    page = <HomePage go={go} language={language} />;

  }


  return (

    <>

      {/* HEADER */}

      <header className="header">

        <div className="container nav">

          <Brand language={language} />


          <nav
            className={
              menu
                ? 'mobile-open'
                : ''
            }
          >

            <a
              href="#home"
              onClick={() => setMenu(false)}
            >
              {t("Home")}
            </a>

            <a
              href="#about"
              onClick={() => setMenu(false)}
            >
              {t("About Us")}
            </a>

            <a
              href="#products"
              onClick={() => setMenu(false)}
            >
              {t("Products")}
            </a>

            <a
              href="#services"
              onClick={() => setMenu(false)}
            >
              {t("Services")}
            </a>

            <a
              href="#contact"
              onClick={() => setMenu(false)}
            >
              {t("Contact")}
            </a>

          </nav>


          <a
            className="nav-cta"
            href="#products"
          >
            {t("Explore Products")}
            <ArrowRight size={16} />
          </a>


          <div className="language-switcher" role="group" aria-label={language === "ar" ? "اللغة" : "Language"}>
            <button type="button" className={language === "en" ? "language-option selected" : "language-option"} aria-pressed={language === "en"} onClick={() => setLanguage("en")}>EN</button>
            <span aria-hidden="true">|</span>
            <button type="button" className={language === "ar" ? "language-option selected" : "language-option"} aria-pressed={language === "ar"} onClick={() => setLanguage("ar")}>Arabic</button>
          </div>

          <button
            className="menu-btn"
            onClick={() =>
              setMenu(!menu)
            }
            aria-label={t("Menu")}
          >

            {menu
              ? <X />
              : <Menu />
            }

          </button>

        </div>

      </header>


      <main>

        {page}

      </main>


      {/* FOOTER */}

      <footer>

        <div className="container footer-grid">

          <Brand language={language} />

          <p>
            {t("Better Supplies. Healthier Tomorrow.")}
          </p>

          <div className="footer-company-info">
            <strong>{t("Eastern Medical Supplies")}</strong>
            <p><b>{t("Address:")}</b> Building No. 7759 Prince Thamer 17th Street,<br/>PO Box 9092, Al Shamaliya,<br/>Al Khobar - 34426, KSA.</p>
            <p><b>{t("Phone:")}</b> <a href="tel:+966138919092" dir="ltr">+966 13 891 9092</a></p>
            <p><b>{t("Email:")}</b> <a href={`mailto:${COMPANY_EMAIL}`} dir="ltr">{COMPANY_EMAIL}</a></p>
            <p><b>{t("Website:")}</b> <a href="http://www.easternmedsupplies.com" target="_blank" rel="noreferrer" dir="ltr">www.easternmedsupplies.com</a></p>
          </div>

        </div>

      </footer>

    </>

  );

}

export default App;
