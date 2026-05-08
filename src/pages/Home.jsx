import { Link } from 'react-router-dom';

const features = [
  { icon: '🌿', title: 'Herbal Plants', desc: 'Explore 50+ medicinal plants with detailed usage and benefits.', link: '/plants' },
  { icon: '🏡', title: 'Home Remedies', desc: 'Natural remedies for cold, skin, digestion, stress and more.', link: '/remedies' },
  { icon: '👨‍⚕️', title: 'Expert Doctors', desc: 'Connect with certified Ayurvedic and herbal health experts.', link: '/doctors' },
  { icon: '💬', title: 'AI Chatbot', desc: 'Ask our herbal assistant anything about plants and remedies.', link: '/' },
];

const herbs = [
  { name: 'Tulsi', emoji: '🌱', tag: 'Immunity' },
  { name: 'Ashwagandha', emoji: '🌾', tag: 'Stress' },
  { name: 'Aloe Vera', emoji: '🪴', tag: 'Skin' },
  { name: 'Neem', emoji: '🍃', tag: 'Blood' },
  { name: 'Ginger', emoji: '🫚', tag: 'Digestion' },
  { name: 'Amla', emoji: '🫐', tag: 'Vitamin C' },
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-herb-800 via-herb-700 to-herb-600 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=1200')] bg-cover bg-center" />
        <div className="relative max-w-7xl mx-auto px-4 py-24 text-center">
          <span className="badge bg-herb-500 text-white mb-4 inline-block">🌿 AYUSH Certified Information</span>
          <h1 className="font-display text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Welcome to the<br />
            <span className="text-herb-200">Digital Herbal Garden</span>
          </h1>
          <p className="text-herb-100 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Explore the wonders of nature — medicinal plants, home remedies, and Ayurvedic wisdom for your daily wellness.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/plants" className="bg-white text-herb-700 px-8 py-3 rounded-xl font-semibold hover:bg-herb-50 transition-all">
              Explore Plants 🌱
            </Link>
            <Link to="/remedies" className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-herb-700 transition-all">
              Home Remedies 🏡
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="section-title">What We Offer</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Everything you need to explore natural wellness in one place.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <Link to={f.link} key={f.title} className="card p-6 text-center hover:border-herb-300 group">
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-gray-800 mb-2 group-hover:text-herb-600 transition-colors">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Herbs */}
      <section className="bg-herb-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Popular Herbs</h2>
            <p className="text-gray-500">Most searched medicinal plants in our garden</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {herbs.map((h) => (
              <Link to="/plants" key={h.name} className="card p-4 text-center hover:border-herb-300 group cursor-pointer">
                <div className="text-4xl mb-2">{h.emoji}</div>
                <p className="font-medium text-gray-800 text-sm group-hover:text-herb-600">{h.name}</p>
                <span className="badge text-xs mt-1">{h.tag}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="bg-herb-700 rounded-3xl p-12 text-white">
          <h2 className="font-display text-3xl font-bold mb-4">Start Your Herbal Journey Today</h2>
          <p className="text-herb-200 mb-8 max-w-xl mx-auto">Register for free to save your favourite plants, get personalised remedy suggestions and connect with experts.</p>
          <Link to="/register" className="bg-white text-herb-700 px-8 py-3 rounded-xl font-semibold hover:bg-herb-50 transition-all inline-block">
            Create Free Account
          </Link>
        </div>
      </section>
    </div>
  );
}
