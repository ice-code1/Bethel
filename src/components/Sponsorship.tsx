import { HeartHandshake } from 'lucide-react';

interface SponsorshipSectionProps {
  sponsorshipUrl: string;
}

export default function SponsorshipSection({ sponsorshipUrl }: SponsorshipSectionProps) {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-purple-50/30 to-white"></div>

      {/* Glow blobs */}
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-1/3 right-10 w-72 h-72 bg-purple-300 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">

          {/* Title */}
          <div className="mb-8">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-800 via-purple-600 to-purple-800 bg-clip-text text-transparent">
              Partner With Us
            </h2>
            <p className="text-gray-600 text-lg md:text-xl font-light max-w-2xl mx-auto">
              Be a part of what God is doing at Bethel. Your support helps make this divine gathering possible.
            </p>
          </div>

          {/* Card */}
          <div className="relative group max-w-xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>

            <div className="relative bg-white/90 backdrop-blur-sm border border-purple-200 rounded-2xl p-10 shadow-xl hover:shadow-2xl transition-all">

              <div className="flex flex-col items-center text-center">
                
                <div className="p-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl text-white shadow-lg mb-6">
                  <HeartHandshake className="w-8 h-8" />
                </div>

                <h3 className="text-2xl font-bold text-purple-900 mb-3">
                  Sponsorship & Donations
                </h3>

                <p className="text-gray-700 mb-8 leading-relaxed">
                  Your generosity makes room for lives to be transformed. Click below to partner with us through sponsorship or giving.
                </p>

                {/* Button */}
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSfc6zulq4Z-9qHk6V6qrqVzkr9726zp50b_LSkkcLkd3HnLOA/viewform?usp=header"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative group w-full sm:w-auto"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-purple-700 rounded-xl blur-lg opacity-60 group-hover:opacity-80 transition-opacity"></div>

                  <div className="relative bg-gradient-to-r from-purple-600 to-purple-700 text-white px-10 py-4 rounded-xl shadow-xl hover:shadow-2xl transition-all font-semibold text-lg group-hover:-translate-y-1 flex items-center justify-center gap-3">
                    <HeartHandshake className="w-6 h-6" />
                    <span>Become a Partner</span>
                  </div>
                </a>

              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent"></div>
    </section>
  );
}