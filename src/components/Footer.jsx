import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-herb-900 text-herb-100 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-display text-xl font-bold text-white mb-3">🌿 Digital Herbal Garden</h3>
          <p className="text-herb-300 text-sm leading-relaxed">
            Your natural wellness companion. Promoting the benefits of herbal plants and Ayurvedic remedies.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm text-herb-300">
            <Link to="/plants" className="hover:text-white transition-colors">Herbal Plants</Link>
            <Link to="/remedies" className="hover:text-white transition-colors">Home Remedies</Link>
            <Link to="/doctors" className="hover:text-white transition-colors">Doctor Info</Link>
            <Link to="/feedback" className="hover:text-white transition-colors">Feedback</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Contact</h4>
          <p className="text-herb-300 text-sm">herbalcare@gmail.com</p>
          <p className="text-herb-300 text-sm mt-1">Pune, Maharashtra, India</p>
        </div>
      </div>
      <div className="border-t border-herb-800 text-center py-4 text-herb-400 text-xs">
        © 2025 Digital Herbal Garden. All rights reserved.
      </div>
    </footer>
  );
}
