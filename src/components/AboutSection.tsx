interface AboutSectionProps {
  description: string;
  scriptureReference: string;
}

export default function AboutSection({ description, scriptureReference }: AboutSectionProps) {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-purple-50/30 to-white"></div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-200 rounded-full blur-3xl opacity-20 animate-pulse"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6">
            <div className="flex items-center justify-center gap-2 text-purple-600">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-purple-400"></div>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738 5.42a1 1 0 01-.285 1.05A3.989 3.989 0 0115 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.738-5.42-1.233-.617a1 1 0 01.894-1.788l1.599.799L11 4.323V3a1 1 0 011-1h-2zM5.5 9.643a3.5 3.5 0 000 6.714V9.643z" />
              </svg>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-purple-400"></div>
            </div>
          </div>

          

          <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-purple-800 via-purple-600 to-purple-800 bg-clip-text text-transparent">
            What is Bethel?
          </h2>

          <div className="relative mb-12">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-100 via-white to-purple-100 blur-2xl opacity-50"></div>
            <p className="relative text-lg md:text-xl text-gray-700 leading-relaxed font-light">
             {description}
            </p>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-purple-600 rounded-xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
            <div className="relative bg-white/80 backdrop-blur-sm border-2 border-purple-200 rounded-xl p-8 shadow-xl">
              <svg className="w-8 h-8 mx-auto mb-4 text-purple-600 opacity-50" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <p className="text-purple-900 italic text-base md:text-lg leading-relaxed font-light">
                "He was afraid and said, “How awesome is this place!...He called that place Bethel, though the city used to be called Luz. Genesis 28:17, 19"
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent"></div>
    </section>
  );
}
