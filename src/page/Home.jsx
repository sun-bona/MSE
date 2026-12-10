import HeroSlider from '../components/HeroSlider.jsx';
import ContactBox from '../components/ContactBox.jsx';
import VisitorStats from '../components/VisitorStats.jsx';
import HomePanelCard from '../cards/HomePanelCard.jsx';
import { homePanels } from '../data/homeData.js';

export default function Home() {
  return (
    <>
      <HeroSlider />
      <section className="home-panels container">
        <div className="row g-4">
          {homePanels.map((p) => (
            <div className="col-12 col-md-6 col-lg-4" key={p.id}>
              <HomePanelCard panel={p} />
            </div>
          ))}
        </div>
      </section>
      <section className="home-info container">
        <div className="row g-4 align-items-center">
          <div className="col-12 col-md-12"><ContactBox /></div>
          {/* <div className="col-12 col-md-6"><VisitorStats /></div> */}
        </div>
      </section>
    </>
  );
}
