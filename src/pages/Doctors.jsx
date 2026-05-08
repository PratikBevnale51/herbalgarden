import { useState, useEffect } from 'react';
import { doctorsService } from '../services/doctorsService';
import { contactService } from '../services/contactService';

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const data = await doctorsService.getDoctors();
        setDoctors(data);
      } catch (err) {
        console.error('Error fetching doctors:', err);
      }
    };
    fetchDoctors();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await contactService.sendMessage(form);
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      console.error('Error sending message:', err);
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <h1 className="section-title">Our Herbal Health Experts 👨‍⚕️</h1>
        <p className="text-gray-500">Connect with certified Ayurvedic and herbal medicine practitioners</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-14">
        {doctors.map(doc => (
          <div key={doc.id} className="card p-6 flex gap-4 items-start">
            <div className="w-14 h-14 rounded-full bg-herb-100 flex items-center justify-center text-2xl shrink-0">👨‍⚕️</div>
            <div>
              <h3 className="font-semibold text-gray-800 text-lg">{doc.name}</h3>
              <p className="text-herb-600 text-sm mb-2">{doc.specialization}</p>
              <p className="text-gray-500 text-sm">📧 {doc.email}</p>
              <p className="text-gray-500 text-sm">📞 {doc.phone}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Contact Form */}
      <div className="card p-8 max-w-xl mx-auto">
        <h2 className="font-display text-2xl font-bold text-herb-800 mb-6 text-center">Send a Message</h2>
        {status === 'success' && <div className="bg-green-50 text-green-600 px-4 py-3 rounded-lg mb-4 text-sm">Message sent successfully!</div>}
        {status === 'error' && <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-4 text-sm">Failed to send message. Try again.</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input className="input" placeholder="Your Name" value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })} required />
          <input className="input" type="email" placeholder="Your Email" value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })} required />
          <textarea className="input h-28 resize-none" placeholder="Your Message" value={form.message}
            onChange={e => setForm({ ...form, message: e.target.value })} required />
          <button type="submit" disabled={loading} className="btn-primary w-full py-3">
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  );
}
