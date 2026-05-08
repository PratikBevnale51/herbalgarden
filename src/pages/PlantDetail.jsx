import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { plantsService } from '../services/plantsService';

export default function PlantDetail() {
  const { id } = useParams();
  const [plant, setPlant] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlant = async () => {
      try {
        const data = await plantsService.getPlantById(id);
        setPlant(data);
      } catch (err) {
        console.error('Error fetching plant:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPlant();
  }, [id]);

  if (loading) return <div className="text-center py-20 text-herb-600">Loading...</div>;
  if (!plant) return <div className="text-center py-20 text-gray-400">Plant not found.</div>;

  const imageUrl = plant.image 
    ? (plant.image.startsWith('http') ? plant.image : `/images/plants/${plant.image}`)
    : null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <Link to="/plants" className="text-herb-600 text-sm hover:underline mb-6 inline-block">&larr; Back to Plants</Link>
      <div className="card overflow-hidden">
        <div className="h-72 bg-herb-50 flex items-center justify-center overflow-hidden">
          {imageUrl ? (
            <img src={imageUrl}
              alt={plant.name} className="w-full h-full object-cover" />
          ) : <span className="text-8xl">🌿</span>}
        </div>
        <div className="p-8">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="font-display text-3xl font-bold text-herb-800">{plant.name}</h1>
            <span className="badge">{plant.category}</span>
          </div>
          {plant.scientific_name && <p className="text-gray-400 italic mb-6">{plant.scientific_name}</p>}

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-herb-50 rounded-xl p-5">
              <h3 className="font-semibold text-herb-700 mb-2">📖 Description</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{plant.description}</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-5">
              <h3 className="font-semibold text-blue-700 mb-2">💊 Usage</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{plant.usage}</p>
            </div>
            {plant.benefits && (
              <div className="bg-amber-50 rounded-xl p-5 md:col-span-2">
                <h3 className="font-semibold text-amber-700 mb-2">✨ Benefits</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{plant.benefits}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
