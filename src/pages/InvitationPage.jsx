import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import CelebrationsSection from '../components/CelebrationsSection';
import DoorEntranceOverlay from '../components/DoorEntranceOverlay';
import FooterDua from '../components/FooterDua';
import HeroSection from '../components/HeroSection';
import RsvpSection from '../components/RsvpSection';
import ScheduleSection from '../components/ScheduleSection';
import ScrollMoreButton from '../components/ScrollMoreButton';
import StoryCountdownSection from '../components/StoryCountdownSection';
import VenueSection from '../components/VenueSection';

export default function InvitationPage() {
  const { hash } = useLocation();

  useEffect(() => {
    document.title = 'Shahma Sanah & Muhammed Ijas — Wedding Invitation';
  }, []);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [hash]);

  return (
    <div className="bg-damask min-h-[100dvh] flex flex-col overflow-x-clip">
      <DoorEntranceOverlay />
      <HeroSection />
      <StoryCountdownSection />
      <CelebrationsSection />
      <ScheduleSection />
      <VenueSection />
      <RsvpSection />
      <FooterDua />
      <ScrollMoreButton />
    </div>
  );
}
