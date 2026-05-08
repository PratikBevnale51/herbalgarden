import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { feedbackService } from '../services/feedbackService';

export default function Feedback() {
  const { user } = useAuth();
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rating) return alert('Please select a rating');
    setLoading(true);
    try {
      await feedbackService.submitFeedback({ rating, message });
      setStatus('success');
      setRating(0); setMessage('');
    } catch (err) {
      console.error('Error submitting feedback:', err);
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-center px-4">
      <div className="text-6xl">🔒</div>
      <h2 className="font-display text-2xl font-bold text-herb-800">Login Required</h2>
      <p className="text-gray-500">Please login to submit your feedback.</p>
      <Link to="/login" className="btn-primary">Login Now</Link>
    </div>
  );

  return (
    <div className="max-w-lg mx-auto px-4 py-16">
      <div className="card p-8 text-center">
        <div className="text-5xl mb-4">⭐</div>
        <h1 className="font-display text-2xl font-bold text-herb-800 mb-2">Rate Your Experience</h1>
        <p className="text-gray-500 text-sm mb-8">Help us improve by sharing your feedback</p>

        {status === 'success' && <div className="bg-green-50 text-green-600 px-4 py-3 rounded-lg mb-4 text-sm">Thank you for your feedback!</div>}
        {status === 'error' && <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-4 text-sm">Failed to submit. Try again.</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Star Rating */}
          <div className="flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map(star => (
              <button type="button" key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHover(star)}
                onMouseLeave={() => setHover(0)}
                className={`text-4xl transition-transform hover:scale-110 ${
                  (hover || rating) >= star ? 'text-yellow-400' : 'text-gray-200'}`}>
                ★
              </button>
            ))}
          </div>
          <p className="text-sm text-gray-500">
            {rating ? ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][rating] : 'Select a rating'}
          </p>

          <textarea className="input h-32 resize-none text-left" placeholder="Write your feedback here..."
            value={message} onChange={e => setMessage(e.target.value)} required />

          <button type="submit" disabled={loading} className="btn-primary w-full py-3">
            {loading ? 'Submitting...' : 'Submit Feedback'}
          </button>
        </form>
      </div>
    </div>
  );
}
