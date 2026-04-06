import { useState, useEffect, useRef } from 'react';
import { Sparkles, Music, BookOpen, Moon } from 'lucide-react';

interface Activity {
  name: string;
  description: string;
}

interface ActivitiesSectionProps {
  activities: Activity[];
}

const activityIcons = [Sparkles, Music, BookOpen, Moon];

export default function ActivitiesSection({ activities }: ActivitiesSectionProps) {
  const [visibleActivities, setVisibleActivities] = useState<boolean[]>(
    new Array(activities.length).fill(false)
  );
  const activityRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = activityRefs.current.map((ref, index) => {
      if (!ref) return null;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleActivities((prev) => {
                const newState = [...prev];
                newState[index] = true;
                return newState;
              });
            }
          });
        },
        { threshold: 0.2 }
      );

      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, [activities.length]);

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-purple-50/40 to-white"></div>

      <div className="absolute top-1/3 right-0 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-purple-300 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1.5s' }}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-800 via-purple-600 to-purple-800 bg-clip-text text-transparent">
            Activities
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 via-purple-600 to-purple-400 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          {activities.map((activity, index) => {
            const Icon = activityIcons[index % activityIcons.length];
            const animationDelay = index * 150;

            return (
              <div
                key={index}
                ref={(el) => (activityRefs.current[index] = el)}
                className={`relative transform transition-all duration-700 ease-out ${
                  visibleActivities[index]
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-12 opacity-0'
                }`}
                style={{ transitionDelay: `${animationDelay}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
                <div className="relative bg-white/90 backdrop-blur-sm border border-purple-200 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 group">
                  <div className="flex items-start gap-4">
                    <div className="p-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl text-white shadow-lg group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-purple-900 mb-2">
                        {activity.name}
                      </h3>
                      <p className="text-gray-700 leading-relaxed">
                        {activity.description}
                      </p>
                    </div>
                  </div>

                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-200 to-transparent rounded-bl-full opacity-20"></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
