import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, Info } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { BrandLogo, PageTransition } from '../../components/common/UIComponents';

export default function AdminLogin() {
  const { adminLogin } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@rasoighar.in');
  const [password, setPassword] = useState('rasoi2026');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@') || password.length < 4) {
      showToast('Enter valid admin credentials', 'error');
      return;
    }
    adminLogin(email);
    showToast('Welcome to Rasoi Ghar Admin Studio');
    navigate('/admin');
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#172B25] flex items-center justify-center p-4 rg-grain">
        <div className="w-full max-w-md bg-[#F5F0E6] rounded-3xl p-8 sm:p-10 shadow-2xl border border-[#D2A34A]/40">
          <div className="flex items-center justify-between mb-8">
            <Link to="/">
              <BrandLogo />
            </Link>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#172B25] text-[#D2A34A] text-[10px] font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-3 h-3" /> Studio
            </span>
          </div>

          <h1 className="font-serif text-3xl text-[#172B25]">Admin Sign In</h1>
          <p className="text-sm text-[#525A52] mt-1 mb-6">
            Manage recipes, translations, inventory, orders, and community voices.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">
                Studio Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white border border-[#172B25]/15 text-sm focus:outline-none focus:border-[#D2A34A]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white border border-[#172B25]/15 text-sm focus:outline-none focus:border-[#D2A34A]"
              />
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-semibold hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
            >
              Enter Admin Studio <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-5 flex items-start gap-2 p-3 rounded-xl bg-[#E8EEE5] text-xs text-[#172B25]">
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <span>Demo credentials pre-filled. All CRUD edits persist in localStorage and update the public site live.</span>
          </div>

          <p className="text-center text-xs text-[#525A52] mt-5">
            <Link to="/" className="underline hover:text-[#172B25]">← Return to Public Website</Link>
          </p>
        </div>
      </div>
    </PageTransition>
  );
}
