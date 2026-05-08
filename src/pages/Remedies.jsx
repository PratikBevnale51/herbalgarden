import { useState, useEffect } from 'react';
import { remediesService } from '../services/remediesService';

const categories = [
  { key: 'cold', label: '🤧 Cold & Cough' },
  { key: 'stress', label: '😴 Stress & Sleep' },
  { key: 'digestion', label: '🍵 Digestion' },
  { key: 'skin', label: '🧴 Skin Care' },
  { key: 'dental', label: '🦷 Dental' },
  { key: 'respiratory', label: '🫁 Respiratory' },
  { key: 'immunity', label: '🛡️ Immunity' },
];

export default function Remedies() {
  const [remedies, setRemedies] = useState([]);
  const [activeCategory, setActiveCategory] = useState('cold');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRemedies = async () => {
      setLoading(true);
      try {
        const data = await remediesService.getRemedies({ category: activeCategory });
        setRemedies(data);
      } catch (err) {
        console.error('Error fetching remedies:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRemedies();
  }, [activeCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <h1 className="section-title">Home Remedies 🏡</h1>
        <p className="text-gray-500">Natural remedies for common health issues</p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 justify-center mb-10">
        {categories.map(c => (
          <button key={c.key} onClick={() => setActiveCategory(c.key)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeCategory === c.key ? 'bg-herb-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-herb-400'}`}>
            {c.label}
          </button>
        ))}
      </div>

      {/* Remedies */}
      {loading ? (
        <div className="text-center py-20 text-herb-600">Loading remedies...</div>
      ) : remedies.length === 0 ? (
        <div className="text-center py-20 text-gray-400">No remedies found for this category.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {remedies.map(remedy => (
            <div key={remedy.id} className="card p-6">
              <h3 className="font-semibold text-herb-700 text-lg mb-3">{remedy.title}</h3>
              <div className="mb-3">
                <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Ingredients</span>
                <p className="text-gray-600 text-sm mt-1">{remedy.ingredients}</p>
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Instructions</span>
                <p className="text-gray-600 text-sm mt-1 leading-relaxed">{remedy.instructions}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
