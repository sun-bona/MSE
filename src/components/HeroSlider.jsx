import { useState } from 'react';
import { Carousel } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { heroSlides } from '../data/homeData.js';
import { useLang, useT } from '../context/LangContext.jsx';

export default function HeroSlider() {
  const lang = useLang();
  const t = useT();
  const [index, setIndex] = useState(0);

  return (
    <section className="hero">
      <Carousel activeIndex={index} onSelect={setIndex} interval={4500} fade indicators={false}>
        {heroSlides.map((s, i) => (
          <Carousel.Item key={s.title.en}>
            <div className={`hero-slide hero-slide-${i % 3}`}
            style={
                s.image
                  ? {
                      backgroundImage: `linear-gradient(90deg, rgba(0,0,0,.55), rgba(0,0,0,.1)), url(${s.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }
                  : undefined
              }
            >
              <div className="container h-100 d-flex align-items-center">
                <div className="hero-caption">
                  <h2>{t(s.title)}</h2>
                  {/* <Link className="btn btn-brand" to={`/${lang}/${s.path}`}>
                    {lang === 'kh' ? 'ព័ត៌មានបន្ថែម' : 'Learn more'}
                  </Link> */}
                </div>
              </div>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>
      <div className="hero-tabs container">
        {heroSlides.map((s, i) => (
          <button key={s.title.en} type="button" className={i === index ? 'active' : ''} onClick={() => setIndex(i)}>
            {t(s.title)}
          </button>
        ))}
      </div>
    </section>
  );
}
