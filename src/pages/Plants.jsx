import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { plantsService } from '../services/plantsService';

const categories = ['All', 'Immunity', 'Stress', 'Skin', 'Digestion', 'Heart'];

export default function Plants() {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchPlants = async () => {
      setLoading(true);
      try {
        const data = await plantsService.getPlants({ 
          category: category !== 'All' ? category : undefined, 
          search: search || undefined 
        });
        setPlants(data);
      } catch (err) {
        console.error('Error fetching plants:', err);
      } finally {
        setLoading(false);
      }
    };
    const debounce = setTimeout(fetchPlants, 300);
    return () => clearTimeout(debounce);
  }, [category, search]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <h1 className="section-title">Herbal Plants 🌿</h1>
        <p className="text-gray-500">Discover medicinal plants used in AYUSH practices</p>
      </div>

      {/* Search */}
      <div className="max-w-md mx-auto mb-6">
        <input className="input" placeholder="🔍  Search plants..."
          value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 justify-center mb-10">
        {categories.map(c => (
          <button key={c} onClick={() => setCategory(c)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              category === c ? 'bg-herb-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-herb-400'}`}>
            {c}
          </button>
        ))}
      </div>

      {/* Plants Grid */}
      {loading ? (
        <div className="text-center py-20 text-herb-600 text-lg">Loading plants...</div>
      ) : plants.length === 0 ? (
        <div className="text-center py-20 text-gray-400">No plants found. Try a different search.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {plants.map(plant => (
            <Link to={`/plants/${plant.id}`} key={plant.id} className="card group">
              <div className="h-48 bg-herb-50 flex items-center justify-center overflow-hidden">
                {plant.image ? (
                  <img src={plant.image.startsWith('http') ? plant.image : `/images/plants/${plant.image}`}
                    alt={plant.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                ) : (
                  <span className="text-6xl">🌿</span>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-800 group-hover:text-herb-600 transition-colors">{plant.name}</h3>
                  <span className="badge ml-2 shrink-0">{plant.category}</span>
                </div>
                {plant.scientific_name && (
                  <p className="text-xs text-gray-400 italic mb-2">{plant.scientific_name}</p>
                )}
                <p className="text-sm text-gray-500 line-clamp-2">{plant.description}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
