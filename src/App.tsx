import { useState, useEffect } from 'react';
import { supabase, EventDetails } from './lib/supabase';
import FloatingParticles from './components/FloatingParticles';
import HeroSection from './components/HeroSection';
import StickyCountdown from './components/StickyCountdown';
import AboutSection from './components/AboutSection';
import EventDetailsSection from './components/EventDetailsSection';
import ActivitiesSection from './components/ActivitiesSection';
import RegistrationSection from './components/RegistrationSection';
import MusicPlayer from './components/MusicPlayer';
import Footer from './components/Footer';
import SponsorshipSection from './components/Sponsorship';

function App() {
  const [eventData, setEventData] = useState<EventDetails | null>(null);
  const [showHero, setShowHero] = useState(true);
  const [showStickyCountdown, setShowStickyCountdown] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEventData();
  }, []);

  const fetchEventData = async () => {
    try {
      const { data, error } = await supabase
        .from('event_details')
        .select('*')
        .eq('is_active', true)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setEventData(data);
        document.title = data.event_name;
      }
    } catch (error) {
      console.error('Error fetching event data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleHeroAnimationComplete = () => {
    setShowHero(false);
    setShowStickyCountdown(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-white">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-purple-600 font-light">Loading...</p>
        </div>
      </div>
    );
  }

      const fallbackData: EventDetails = {
      event_name: "Bethel Camp",
      event_date: "2026-08-15T09:00:00+01:00",
      description: "A powerful gathering of prayer and intercession.",
      scripture_reference: "Genesis 28:12",
      location_name: "RCCG Redemption Camp Old Auditorium",
      location_address: "Redemption City, Ogun State, Nigeria",
      location_lat: 6.8026269,
      location_lng: 3.4481681,
      activities: [
        { name: "Prayer", description: "Deep intercession sessions" },
        { name: "Worship", description: "Atmosphere of worship" },
      ],
      registration_url: "#",
      is_active: true,
    };

    const data = eventData || fallbackData;

  return (
    <div className="relative min-h-screen bg-white overflow-x-hidden">
      <FloatingParticles />

      {showHero && (
        <HeroSection
          eventDate={data.event_date}
          onAnimationComplete={handleHeroAnimationComplete}
        />
      )}

      <StickyCountdown
        eventDate={data.event_date}
        isVisible={showStickyCountdown}
      />

      <main className={`relative transition-opacity duration-1000 ${showHero ? 'opacity-0' : 'opacity-100'}`}>
        <div className="pt-20">
          <AboutSection
            description={data.description}
            scriptureReference={data.scripture_reference}
          />

          <EventDetailsSection
            eventDate={data.event_date}
            locationName={data.location_name}
            locationAddress={data.location_address}
            locationLat={data.location_lat}
            locationLng={data.location_lng}
          />

          <ActivitiesSection activities={data.activities} />

          <SponsorshipSection
            sponsorshipUrl="https://docs.google.com/forms/d/e/YOUR_FORM_LINK"
          />

          <RegistrationSection
            eventName={data.event_name}
            eventDate={data.event_date}
            locationName={data.location_name}
            locationAddress={data.location_address}
            registrationUrl={data.registration_url}
          />

          <Footer />
        </div>
      </main>

      <MusicPlayer />
    </div>
  );
}

export default App;
