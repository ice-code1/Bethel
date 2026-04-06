import { Calendar, UserPlus } from 'lucide-react';

interface RegistrationSectionProps {
  eventName: string;
  eventDate: string;
  locationName: string;
  locationAddress: string;
  registrationUrl: string;
}

export default function RegistrationSection({
  eventName,
  eventDate,
  locationName,
  locationAddress,
  registrationUrl,
}: RegistrationSectionProps) {
  const generateGoogleCalendarLink = () => {
    const startDate = new Date(eventDate);
    const endDate = new Date(startDate.getTime() + 4 * 60 * 60 * 1000);

    const formatDate = (date: Date) => {
      return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };

   const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: eventName,
    dates: `${formatDate(startDate)}/${formatDate(endDate)}`,
    details: `Join us for ${eventName} - A powerful time of prayer, intercession, and encounter with God.`,
    location: 'RCCG Redemption Camp Old Auditorium, Redemption City, Ogun State, Nigeria',
  });

    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  };

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-purple-800 to-purple-900">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <div className="inline-block relative">
              <div className="absolute inset-0 bg-white blur-2xl opacity-30 animate-pulse"></div>
              <h2 className="relative text-4xl md:text-5xl font-bold text-white mb-4">
                Join Us at Bethel
              </h2>
            </div>
            <p className="text-purple-200 text-lg md:text-xl font-light">
              Reserve your spot for this divine encounter
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-12">
            <a
              href={generateGoogleCalendarLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="relative group w-full sm:w-auto"
            >
              <div className="absolute inset-0 bg-white rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <div className="relative bg-white text-purple-900 px-8 py-4 rounded-xl shadow-2xl hover:shadow-white/20 transition-all flex items-center justify-center gap-3 font-semibold text-lg group-hover:-translate-y-1">
                <Calendar className="w-6 h-6" />
                <span>Save the Date</span>
              </div>
            </a>

            <a
              href='https://docs.google.com/forms/d/e/1FAIpQLSfz7N6HX6h_ADFEXzT0fYJcKrqsR1BaJYzSIihheLQ2LSoADw/viewform?usp=header'
              target="_blank"
              rel="noopener noreferrer"
              className="relative group w-full sm:w-auto"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-xl blur-lg opacity-60 group-hover:opacity-90 transition-opacity"></div>
              <div className="relative bg-gradient-to-r from-yellow-400 to-yellow-500 text-purple-900 px-8 py-4 rounded-xl shadow-2xl hover:shadow-yellow-400/30 transition-all flex items-center justify-center gap-3 font-bold text-lg group-hover:-translate-y-1">
                <UserPlus className="w-6 h-6" />
                <span>Register Now</span>
              </div>
            </a>
          </div>

          <div className="mt-16 text-purple-300 text-sm">
            <p className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              Limited spots available - Register early to secure your place
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 120" className="w-full text-white">
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            opacity=".25"
            fill="currentColor"
          ></path>
          <path
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
            opacity=".5"
            fill="currentColor"
          ></path>
          <path
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
            fill="currentColor"
          ></path>
        </svg>
      </div>
    </section>
  );
}
