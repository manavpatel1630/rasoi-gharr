import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { AuthShell } from './Login';

export default function ResetPassword() {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [pw, setPw] = useState('');
  const [confirm, setConfirm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (pw.length < 6) {
      showToast('Password should be at least 6 characters', 'error');
      return;
    }
    if (pw !== confirm) {
      showToast('Passwords do not match', 'error');
      return;
    }
    showToast('Password updated in demo mode!');
    navigate('/login');
  };

  return (
    <AuthShell title="Set New Password" subtitle="Choose a secure password for your Rasoi Ghar account.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">New Password</label>
          <input
            type="password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder="Minimum 6 characters"
            className="w-full px-4 py-3 rounded-xl bg-white border border-[#172B25]/15 text-sm focus:outline-none focus:border-[#D2A34A]"
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Confirm Password</label>
          <input
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Repeat new password"
            className="w-full px-4 py-3 rounded-xl bg-white border border-[#172B25]/15 text-sm focus:outline-none focus:border-[#D2A34A]"
          />
        </div>
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-semibold hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
        >
          <Lock className="w-4 h-4" /> Update Password
        </button>
        <p className="text-center text-sm text-[#525A52]">
          <Link to="/login" className="underline">Back to Sign In</Link>
        </p>
      </form>
    </AuthShell>
  );
}
