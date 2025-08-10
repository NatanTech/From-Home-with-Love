import Hero from '../components/Hero.jsx';
import Benefits from '../components/Benefits.jsx';
import TrustBar from '../components/TrustBar.jsx';
import PackageCarousel from '../components/PackageCarousel.jsx';
import CategoryGrid from '../components/CategoryGrid.jsx';
import Testimonials from '../components/Testimonials.jsx';
import HowItWorks from '../components/HowItWorks.jsx';
import FinalCta from '../components/FinalCta.jsx';

export default function HomePage() {
  return (
    <div>
      <Hero />
      <TrustBar />
      <Benefits />
      <PackageCarousel />
      <CategoryGrid />
      <HowItWorks />
      <Testimonials />
      <FinalCta />
    </div>
  );
}


