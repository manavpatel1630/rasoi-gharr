import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { AuthShell } from './Login';

export default function Register() {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', city: 'Ahmedabad', language: 'en', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@') || form.password.length < 4) {
      showToast('Please complete all required fields', 'error');
      return;
    }
    register(form);
    showToast('Welcome to the Rasoi Ghar kitchen!');
    navigate('/profile');
  };

  return (
    <AuthShell title="Join Rasoi Ghar" subtitle="Create your personal cookbook and pantry profile.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Full Name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your full name"
            className="w-full px-4 py-3 rounded-xl bg-white border border-[#172B25]/15 text-sm focus:outline-none focus:border-[#D2A34A]"
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Email Address</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-xl bg-white border border-[#172B25]/15 text-sm focus:outline-none focus:border-[#D2A34A]"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">City</label>
            <input
              type="text"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-white border border-[#172B25]/15 text-sm focus:outline-none focus:border-[#D2A34A]"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Language</label>
            <select
              value={form.language}
              onChange={(e) => setForm({ ...form, language: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-white border border-[#172B25]/15 text-sm"
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी</option>
              <option value="gu">ગુજરાતી</option>
            </select>
          </div>
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Password</label>
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="Create a password"
            className="w-full px-4 py-3 rounded-xl bg-white border border-[#172B25]/15 text-sm focus:outline-none focus:border-[#D2A34A]"
          />
        </div>
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-semibold hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
        >
          Create Account <ArrowRight className="w-4 h-4" />
        </button>
        <p className="text-center text-sm text-[#525A52] pt-2">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-[#172B25] underline">Sign In</Link>
        </p>
      </form>
    </AuthShell>
  );
}
