import { useState, useEffect } from 'react';
import API from '../api/axios';

export default function AdminDashboard() {
  const [plants, setPlants] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [activeTab, setActiveTab] = useState('plants');
  const [form, setForm] = useState({ name: '', scientific_name: '', description: '', usage: '', benefits: '', category: 'Immunity' });
  const [image, setImage] = useState(null);
  const [status, setStatus] = useState('');

  useEffect(() => {
    API.get('/plants').then(res => setPlants(res.data));
    API.get('/feedback').then(res => setFeedback(res.data));
  }, []);

  const handleAddPlant = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => data.append(k, v));
    if (image) data.append('image', image);
    try {
      await API.post('/plants', data, { headers: { 'Content-Type': 'multipart/form-data' } });
      setStatus('Plant added successfully!');
      const res = await API.get('/plants');
      setPlants(res.data);
      setForm({ name: '', scientific_name: '', description: '', usage: '', benefits: '', category: 'Immunity' });
      setImage(null);
    } catch { setStatus('Failed to add plant.'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this plant?')) return;
    await API.delete(`/plants/${id}`);
    setPlants(plants.filter(p => p.id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="font-display text-3xl font-bold text-herb-800 mb-8">Admin Dashboard</h1>

      {/* Tabs */}
      <div className="flex gap-4 mb-8 border-b border-gray-200">
        {['plants', 'feedback'].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`pb-3 px-2 text-sm font-medium capitalize border-b-2 transition-colors ${
              activeTab === tab ? 'border-herb-600 text-herb-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
            {tab === 'plants' ? '🌿 Manage Plants' : '⭐ Feedback'}
          </button>
        ))}
      </div>

      {activeTab === 'plants' && (
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Add Plant Form */}
          <div className="card p-6">
            <h2 className="font-semibold text-gray-800 mb-4">Add New Plant</h2>
            {status && <div className="text-sm text-herb-600 bg-herb-50 px-3 py-2 rounded mb-4">{status}</div>}
            <form onSubmit={handleAddPlant} className="space-y-3">
              {[
                { key: 'name', placeholder: 'Plant Name' },
                { key: 'scientific_name', placeholder: 'Scientific Name' },
                { key: 'description', placeholder: 'Description' },
                { key: 'usage', placeholder: 'Usage' },
                { key: 'benefits', placeholder: 'Benefits' },
              ].map(f => (
                <input key={f.key} className="input text-sm" placeholder={f.placeholder}
                  value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  required={f.key === 'name'} />
              ))}
              <select className="input text-sm" value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value })}>
                {['Immunity', 'Stress', 'Skin', 'Digestion', 'Heart'].map(c => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <input type="file" accept="image/*" className="text-sm text-gray-500"
                onChange={e => setImage(e.target.files[0])} />
              <button type="submit" className="btn-primary w-full">Add Plant</button>
            </form>
          </div>

          {/* Plants List */}
          <div className="card p-6 overflow-auto max-h-[600px]">
            <h2 className="font-semibold text-gray-800 mb-4">All Plants ({plants.length})</h2>
            <div className="space-y-3">
              {plants.map(p => (
                <div key={p.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-800 text-sm">{p.name}</p>
                    <span className="badge text-xs">{p.category}</span>
                  </div>
                  <button onClick={() => handleDelete(p.id)}
                    className="text-red-500 hover:text-red-700 text-sm font-medium">Delete</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'feedback' && (
        <div className="grid gap-4">
          {feedback.map(f => (
            <div key={f.id} className="card p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-800">{f.user_name || 'Anonymous'}</span>
                <span className="text-yellow-400">{'★'.repeat(f.rating)}{'☆'.repeat(5 - f.rating)}</span>
              </div>
              <p className="text-gray-600 text-sm">{f.message}</p>
              <p className="text-gray-400 text-xs mt-2">{new Date(f.created_at).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
