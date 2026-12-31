import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, Info } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { BrandLogo, PageTransition } from '../../components/common/UIComponents';

export function AuthShell({ title, subtitle, children }) {
  return (
    <PageTransition>
      <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#F5F0E6]">
        <div className="hidden lg:flex lg:col-span-6 relative bg-[#172B25] text-[#F5F0E6] flex-col justify-between p-12 overflow-hidden">
          <img
            src="/images/hero-feast.jpg"
            alt="Rasoi Ghar feast"
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D19] via-[#172B25]/70 to-[#0F1D19]/60" />
          <div className="relative z-10">
            <Link to="/">
              <BrandLogo dark showTagline />
            </Link>
          </div>
          <div className="relative z-10 max-w-md">
            <p className="text-xs uppercase tracking-[0.22em] text-[#D2A34A] font-semibold mb-3">
              Multilingual Heritage Kitchen
            </p>
            <h2 className="font-serif text-4xl leading-tight mb-4">
              Cook heirloom Indian recipes in English, हिन्दी, and ગુજરાતી.
            </h2>
            <p className="text-sm text-[#E8EEE5]/80 leading-relaxed">
              Save family favorites, build smart pantry baskets, and revisit every story whenever hunger gathers your table.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 flex items-center justify-center p-6 sm:p-12">
          <div className="w-full max-w-md">
            <div className="lg:hidden mb-8">
              <Link to="/">
                <BrandLogo showTagline />
              </Link>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#172B25]">{title}</h1>
            <p className="text-sm text-[#525A52] mt-2 mb-7">{subtitle}</p>
            {children}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

export default function Login() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [email, setEmail] = useState('priya@rasoighar.in');
  const [password, setPassword] = useState('demo1234');
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@') || password.length < 4) {
      showToast('Please enter a valid email and password', 'error');
      return;
    }
    login(email);
    showToast('Welcome back to Rasoi Ghar!');
    navigate('/profile');
  };

  return (
    <AuthShell title="Welcome Back" subtitle="Sign in to access your saved cookbook and pantry orders.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white border border-[#172B25]/15 text-sm focus:outline-none focus:border-[#D2A34A]"
          />
        </div>
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676]">Password</label>
            <Link to="/forgot-password" className="text-xs font-medium text-[#B18432] hover:underline">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <input
              type={showPw ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white border border-[#172B25]/15 text-sm focus:outline-none focus:border-[#D2A34A]"
            />
            <button
              type="button"
              onClick={() => setShowPw((s) => !s)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#7F9676]"
              aria-label="Toggle password"
            >
              {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-semibold hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
        >
          Sign In <ArrowRight className="w-4 h-4" />
        </button>

        <div className="flex items-start gap-2 p-3 rounded-xl bg-[#E8EEE5] text-xs text-[#172B25]">
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          <span>Demo authentication stored in localStorage. Ready for JWT / Express integration.</span>
        </div>

        <p className="text-center text-sm text-[#525A52] pt-2">
          New to Rasoi Ghar?{' '}
          <Link to="/register" className="font-semibold text-[#172B25] hover:text-[#B18432] underline">
            Create an account
          </Link>
        </p>
        <p className="text-center text-xs text-[#7F9676]">
          Studio staff?{' '}
          <Link to="/admin/login" className="font-medium text-[#172B25] hover:underline">
            Admin Panel Sign In
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
