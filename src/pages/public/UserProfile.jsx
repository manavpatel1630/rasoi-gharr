import { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Heart, Package, Save, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/CartContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { PageTransition, SectionHeader } from '../../components/common/UIComponents';

export default function UserProfile() {
  const { user, updateProfile, logout } = useAuth();
  const { count: wishCount } = useWishlist();
  const { orders } = useData();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: user?.name || 'Guest Home Cook',
    email: user?.email || 'cook@rasoighar.in',
    city: user?.city || 'Ahmedabad',
    phone: user?.phone || '+91 98250 12345',
    preferredLanguage: user?.preferredLanguage || 'en',
    dietaryPreference: user?.dietaryPreference || 'Vegetarian',
  });

  const handleSave = (e) => {
    e.preventDefault();
    if (user) updateProfile(form);
    showToast('Profile preferences updated locally');
  };

  return (
    <PageTransition>
      <section className="bg-[#172B25] text-[#F5F0E6] py-14 rg-grain">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Personal Kitchen"
            title="User Profile"
            subtitle="Manage your culinary preferences, default language, and saved pantry activity."
            dark
          />
        </div>
      </section>

      <section className="py-12 lg:py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-[#172B25]/8 text-center">
            <div className="w-20 h-20 rounded-full bg-[#172B25] text-[#D2A34A] font-serif text-3xl flex items-center justify-center mx-auto mb-4">
              {form.name.charAt(0)}
            </div>
            <h2 className="font-serif text-2xl text-[#172B25]">{form.name}</h2>
            <p className="text-xs text-[#7F9676] mt-1">{form.email}</p>
            <p className="text-xs text-[#525A52] mt-1">{form.city} · {form.dietaryPreference}</p>

            <div className="grid grid-cols-2 gap-3 mt-6 pt-5 border-t border-[#172B25]/8">
              <Link to="/wishlist" className="p-3 rounded-2xl bg-[#F5F0E6]/70 hover:bg-[#E8EEE5] transition-colors">
                <Heart className="w-4 h-4 text-[#D2A34A] mx-auto mb-1" />
                <p className="font-serif text-xl text-[#172B25]">{wishCount}</p>
                <p className="text-[10px] uppercase tracking-wider text-[#525A52]">Saved</p>
              </Link>
              <Link to="/orders" className="p-3 rounded-2xl bg-[#F5F0E6]/70 hover:bg-[#E8EEE5] transition-colors">
                <Package className="w-4 h-4 text-[#D2A34A] mx-auto mb-1" />
                <p className="font-serif text-xl text-[#172B25]">{orders.length}</p>
                <p className="text-[10px] uppercase tracking-wider text-[#525A52]">Orders</p>
              </Link>
            </div>

            {user ? (
              <button
                onClick={logout}
                className="w-full mt-5 inline-flex items-center justify-center gap-2 py-2.5 rounded-full border border-rose-200 text-rose-700 text-xs font-semibold hover:bg-rose-50"
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out
              </button>
            ) : (
              <Link
                to="/login"
                className="w-full mt-5 inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-xs font-semibold"
              >
                <User className="w-3.5 h-3.5" /> Sign In to Sync
              </Link>
            )}
          </div>
        </div>

        <form onSubmit={handleSave} className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-[#172B25]/8 space-y-5">
          <h3 className="font-serif text-2xl text-[#172B25]">Account Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F5F0E6]/60 border border-[#172B25]/15 text-sm focus:outline-none focus:border-[#D2A34A]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F5F0E6]/60 border border-[#172B25]/15 text-sm focus:outline-none focus:border-[#D2A34A]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Phone</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F5F0E6]/60 border border-[#172B25]/15 text-sm focus:outline-none focus:border-[#D2A34A]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">City</label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F5F0E6]/60 border border-[#172B25]/15 text-sm focus:outline-none focus:border-[#D2A34A]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Preferred Script</label>
              <select
                value={form.preferredLanguage}
                onChange={(e) => setForm({ ...form, preferredLanguage: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F5F0E6]/60 border border-[#172B25]/15 text-sm"
              >
                <option value="en">English</option>
                <option value="hi">हिन्दी (Hindi)</option>
                <option value="gu">ગુજરાતી (Gujarati)</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Dietary Style</label>
              <select
                value={form.dietaryPreference}
                onChange={(e) => setForm({ ...form, dietaryPreference: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F5F0E6]/60 border border-[#172B25]/15 text-sm"
              >
                <option value="Vegetarian">Vegetarian</option>
                <option value="Satvik / Jain">Satvik / Jain</option>
                <option value="Vegan">Vegan</option>
                <option value="Gluten-Free">Gluten-Free</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-semibold hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
          >
            <Save className="w-4 h-4" /> Save Preferences
          </button>
        </form>
      </section>
    </PageTransition>
  );
}
