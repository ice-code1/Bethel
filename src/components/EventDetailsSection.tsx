import { Calendar, Clock, MapPin } from 'lucide-react';

interface EventDetailsSectionProps {
  eventDate: string;
  locationName: string;
  locationAddress: string;
  locationLat: number;
  locationLng: number;
}

export default function EventDetailsSection({
  eventDate,
  locationName,
  locationAddress,
  locationLat,
  locationLng,
}: EventDetailsSectionProps) {
  const date = new Date(eventDate);
  const formattedDate = date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const formattedTime = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const mapUrl = `https://www.google.com/maps?q=6.8026269,3.4481681&z=15&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=6.8026269,3.4481681&travelmode=driving`;
  return (
    <section className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-purple-100/20 to-white"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-800 via-purple-600 to-purple-800 bg-clip-text text-transparent">
            Event Details
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 via-purple-600 to-purple-400 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-start">
          <div className="space-y-6">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative bg-white/90 backdrop-blur-sm border border-purple-200 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl text-white shadow-lg">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-purple-900 mb-1">Date</h3>
                    <p className="text-gray-700">Friday, May 15, 2026</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative bg-white/90 backdrop-blur-sm border border-purple-200 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl text-white shadow-lg">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-purple-900 mb-1">Time</h3>
                    <p className="text-gray-700">{formattedTime}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative bg-white/90 backdrop-blur-sm border border-purple-200 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl text-white shadow-lg">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-purple-900 mb-1">Location</h3>
                    <p className="text-gray-700 font-medium">Redemption City Old Arena</p>
                    <p className="text-gray-600 text-sm mt-1">Redemption City Old Arena, Loburo 110113, Ogun State</p>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-purple-700 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <div className="relative bg-gradient-to-r from-purple-600 to-purple-700 text-white px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl transition-all text-center font-semibold">
                Get Directions
              </div>
            </a>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl blur-2xl opacity-20"></div>
            <div className="relative bg-white/90 backdrop-blur-sm border border-purple-200 rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                src={mapUrl}
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
