import { useState } from 'react';
import { Mail, MapPin, Phone, Send, Clock } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { PageTransition, SectionHeader } from '../../components/common/UIComponents';

export default function ContactUs() {
  const { addQuery } = useData();
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@') || !form.message.trim()) {
      showToast('Please complete your name, valid email, and message', 'error');
      return;
    }
    addQuery({
      id: `qry-${Date.now()}`,
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim() || 'General Inquiry',
      message: form.message.trim(),
      date: new Date().toISOString().slice(0, 10),
      status: 'Open',
    });
    setForm({ name: '', email: '', subject: '', message: '' });
    showToast('Thank you! Your message has been sent to our studio.');
  };

  return (
    <PageTransition>
      <section className="bg-[#172B25] text-[#F5F0E6] py-16 rg-grain">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Get in Touch"
            title="Contact Us"
            subtitle="Questions about regional recipes, bulk spice gifting, chef collaborations, or your pantry order — our studio replies warmly."
            dark
          />
        </div>
      </section>

      <section className="py-14 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-5">
          {[
            {
              icon: MapPin,
              title: 'Culinary Studio',
              detail: '24 Heritage Courtyard, Navrangpura, Ahmedabad, Gujarat 380009',
            },
            {
              icon: Mail,
              title: 'Editorial & Pantry Support',
              detail: 'namaste@rasoighar.in',
            },
            {
              icon: Phone,
              title: 'Studio Line',
              detail: '+91 79 4008 1920',
            },
            {
              icon: Clock,
              title: 'Hours',
              detail: 'Monday – Saturday · 9:30 AM to 6:30 PM IST',
            },
          ].map(({ icon: Icon, title, detail }) => (
            <div key={title} className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#172B25]/8">
              <div className="w-11 h-11 rounded-xl bg-[#E8EEE5] text-[#172B25] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg text-[#172B25]">{title}</h3>
                <p className="text-sm text-[#525A52] mt-0.5">{detail}</p>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-9 border border-[#172B25]/8 space-y-5">
          <h2 className="font-serif text-3xl text-[#172B25]">Send a Note</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-xl bg-[#F5F0E6]/60 border border-[#172B25]/15 text-sm focus:outline-none focus:border-[#D2A34A]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Email Address</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-[#F5F0E6]/60 border border-[#172B25]/15 text-sm focus:outline-none focus:border-[#D2A34A]"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Subject</label>
            <input
              type="text"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              placeholder="Recipe request, pantry gifting, feedback..."
              className="w-full px-4 py-3 rounded-xl bg-[#F5F0E6]/60 border border-[#172B25]/15 text-sm focus:outline-none focus:border-[#D2A34A]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Message</label>
            <textarea
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell us how we can help..."
              className="w-full px-4 py-3 rounded-xl bg-[#F5F0E6]/60 border border-[#172B25]/15 text-sm focus:outline-none focus:border-[#D2A34A]"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-semibold hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
          >
            <Send className="w-4 h-4" /> Send Message
          </button>
          <p className="text-xs text-[#7F9676]">
            Demo note: messages appear immediately inside Admin Panel → Contact Queries.
          </p>
        </form>
      </section>
    </PageTransition>
  );
}
