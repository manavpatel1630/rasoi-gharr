import { Link } from 'react-router-dom';
import { Instagram, Youtube, Facebook, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '../common/UIComponents';
import { useLanguage } from '../../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#172B25] text-[#F5F0E6] rg-grain border-t border-[#D2A34A]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo dark showTagline />
            <p className="text-sm text-[#E8EEE5]/75 leading-relaxed max-w-sm">
              {t('footer.aboutText')}
            </p>
            <div className="flex items-center gap-3">
              {[
                { Icon: Instagram, label: 'Instagram', href: '#!' },
                { Icon: Youtube, label: 'YouTube', href: '#!' },
                { Icon: Facebook, label: 'Facebook', href: '#!' },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  onClick={(e) => e.preventDefault()}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-[#E8EEE5]/80 hover:border-[#D2A34A] hover:text-[#D2A34A] transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-serif text-base text-[#D2A34A] mb-4">{t('footer.explore')}</h4>
            <ul className="space-y-2.5 text-sm text-[#E8EEE5]/80">
              <li><Link to="/recipes" className="hover:text-[#D2A34A] transition-colors">{t('nav.recipes')}</Link></li>
              <li><Link to="/categories" className="hover:text-[#D2A34A] transition-colors">{t('nav.categories')}</Link></li>
              <li><Link to="/shop" className="hover:text-[#D2A34A] transition-colors">{t('nav.shop')}</Link></li>
              <li><Link to="/wishlist" className="hover:text-[#D2A34A] transition-colors">{t('nav.wishlist')}</Link></li>
              <li><Link to="/orders" className="hover:text-[#D2A34A] transition-colors">{t('nav.orders')}</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-serif text-base text-[#D2A34A] mb-4">{t('footer.features')}</h4>
            <ul className="space-y-2.5 text-sm text-[#E8EEE5]/80">
              <li><Link to="/ai-suggestions" className="hover:text-[#D2A34A] transition-colors">AI Recipe Suggestions</Link></li>
              <li><Link to="/multilingual" className="hover:text-[#D2A34A] transition-colors">Multilingual Library (EN / HI / GU)</Link></li>
              <li><Link to="/cooking-assistant" className="hover:text-[#D2A34A] transition-colors">Voice Cooking Assistant</Link></li>
              <li><Link to="/search?q=saffron" className="hover:text-[#D2A34A] transition-colors">Ingredient Search</Link></li>
              <li>
                <Link to="/admin/login" className="inline-flex items-center gap-1.5 text-[#A5B99C] hover:text-[#D2A34A] transition-colors">
                  <ShieldCheck className="w-3.5 h-3.5" /> Admin Studio
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-serif text-base text-[#D2A34A] mb-4">{t('footer.company')}</h4>
            <ul className="space-y-3 text-sm text-[#E8EEE5]/80">
              <li><Link to="/about" className="hover:text-[#D2A34A] transition-colors">{t('nav.about')}</Link></li>
              <li><Link to="/contact" className="hover:text-[#D2A34A] transition-colors">{t('nav.contact')}</Link></li>
              <li className="flex items-start gap-2.5 pt-1 text-xs text-[#A5B99C]">
                <MapPin className="w-4 h-4 shrink-0 text-[#D2A34A] mt-0.5" />
                <span>24 Heritage Courtyard, Navrangpura, Ahmedabad 380009</span>
              </li>
              <li className="flex items-center gap-2.5 text-xs text-[#A5B99C]">
                <Mail className="w-4 h-4 shrink-0 text-[#D2A34A]" />
                <span>namaste@rasoighar.in</span>
              </li>
              <li className="flex items-center gap-2.5 text-xs text-[#A5B99C]">
                <Phone className="w-4 h-4 shrink-0 text-[#D2A34A]" />
                <span>+91 79 4008 1920</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A5B99C]">
          <p>© {new Date().getFullYear()} Rasoi Ghar Culinary Studio. All rights reserved.</p>
          <p className="text-center sm:text-right">{t('footer.legalNote')}</p>
        </div>
      </div>
    </footer>
  );
}
