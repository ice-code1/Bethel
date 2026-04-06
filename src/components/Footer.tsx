export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-b from-white to-purple-50 py-12 border-t border-purple-100">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <div className="mb-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-700 to-purple-600 bg-clip-text text-transparent">
              BETHEL
            </h3>
            <p className="text-purple-600 text-sm mt-1">Travail Intercessors Camp</p>
          </div>

          <div className="flex items-center justify-center gap-2 text-purple-600 mb-4">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738 5.42a1 1 0 01-.285 1.05A3.989 3.989 0 0115 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.738-5.42-1.233-.617a1 1 0 01.894-1.788l1.599.799L11 4.323V3a1 1 0 011-1h-2zM5.5 9.643a3.5 3.5 0 000 6.714V9.643z" />
            </svg>
          </div>

          <p className="text-purple-700 text-sm italic max-w-2xl mx-auto mb-6">
            "This is none other than the house of God, and this is the gate of heaven."
          </p>

          <div className="text-gray-600 text-sm">
            <p>&copy; {currentYear} Bethel Camp. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
