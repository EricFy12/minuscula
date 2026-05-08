import Hero from '../sections/Hero';
import Story from '../sections/Story';
import FeaturedDishes from '../sections/FeaturedDishes';
import WineSection from '../sections/WineSection';
import Experiences from '../sections/Experiences';
import Contact from '../sections/Contact';
import type { ExperienceId } from '../sections/Experiences';

export default function HomePage({
  onOpenExperience,
  onOpenReservation,
}: {
  onOpenExperience?: (id: ExperienceId) => void;
  onOpenReservation?: () => void;
}) {
  return (
    <main>
      <Hero onOpenReservation={onOpenReservation} />
      <Story />
      <FeaturedDishes />
      <WineSection />
      <Experiences onOpenExperience={onOpenExperience} />
      <Contact />
    </main>
  );
}
