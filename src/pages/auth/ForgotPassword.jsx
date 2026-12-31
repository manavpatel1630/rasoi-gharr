import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { AuthShell } from './Login';

export default function ForgotPassword() {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      showToast('Please enter a valid email address', 'error');
      return;
    }
    setSent(true);
    showToast('Demo password reset link generated');
  };

  return (
    <AuthShell title="Reset Your Access" subtitle="Enter your email to receive a password reset link.">
      {sent ? (
        <div className="p-6 rounded-2xl bg-[#E8EEE5] border border-[#A5B99C] text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-[#172B25] mx-auto" />
          <p className="font-serif text-2xl text-[#172B25]">Check Your Inbox</p>
          <p className="text-sm text-[#525A52]">
            In demo mode, no email is actually sent. You can proceed directly to the reset password screen below.
          </p>
          <Link
            to="/reset-password"
            className="inline-block px-6 py-2.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-semibold"
          >
            Continue to Reset Password →
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl bg-white border border-[#172B25]/15 text-sm focus:outline-none focus:border-[#D2A34A]"
            />
          </div>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-semibold hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
          >
            <Mail className="w-4 h-4" /> Send Reset Link
          </button>
          <p className="text-center text-sm text-[#525A52]">
            <Link to="/login" className="underline hover:text-[#172B25]">Return to Sign In</Link>
          </p>
        </form>
      )}
    </AuthShell>
  );
}
