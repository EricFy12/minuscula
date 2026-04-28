import Hero from '../sections/Hero';
import Story from '../sections/Story';
import FeaturedDishes from '../sections/FeaturedDishes';
import WineSection from '../sections/WineSection';
import Experiences from '../sections/Experiences';
import Contact from '../sections/Contact';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Story />
      <FeaturedDishes />
      <WineSection />
      <Experiences />
      <Contact />
    </main>
  );
}
