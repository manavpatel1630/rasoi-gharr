import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { AdminPageHeader } from '../../components/admin/AdminUI';
import { slugify } from '../../utils/formatters';

const IMAGE_PRESETS = [
  { label: 'Gujarati Platter', value: '/images/gujarati.jpg' },
  { label: 'Punjabi Handi', value: '/images/punjabi.jpg' },
  { label: 'South Indian Dosa', value: '/images/south-indian.jpg' },
  { label: 'Saffron Biryani', value: '/images/biryani.jpg' },
  { label: 'Royal Desserts', value: '/images/desserts.jpg' },
  { label: 'Street Snacks', value: '/images/snacks.jpg' },
  { label: 'Masala Chai', value: '/images/chai.jpg' },
  { label: 'Regional Thali', value: '/images/regional-thali.jpg' },
];

export default function AddEditRecipe() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { recipes, categories, upsertRecipe } = useData();
  const { showToast } = useToast();

  const existing = id ? recipes.find((r) => r.id === id) : null;

  const [form, setForm] = useState({
    titleEn: '',
    titleHi: '',
    titleGu: '',
    descEn: '',
    category: categories[0]?.slug || 'gujarati',
    region: 'Gujarat',
    time: 35,
    servings: 4,
    difficulty: 'Easy',
    calories: 240,
    author: 'Chef Meera Patel',
    image: '/images/gujarati.jpg',
    ingredientsText: 'Fine Besan - 1 cup\nA2 Ghee - 2 tbsp\nTurmeric - 1/2 tsp',
    stepsText: 'Prepare and measure all fresh ingredients.\nSlow-cook aromatics over gentle flame.\nGarnish warmly and serve immediately.',
    trending: false,
  });

  useEffect(() => {
    if (existing) {
      setForm({
        titleEn: existing.title.en || '',
        titleHi: existing.title.hi || '',
        titleGu: existing.title.gu || '',
        descEn: existing.description.en || '',
        category: existing.category,
        region: existing.region,
        time: existing.time,
        servings: existing.servings,
        difficulty: existing.difficulty,
        calories: existing.calories || 250,
        author: existing.author,
        image: existing.image,
        ingredientsText: existing.ingredients.map((i) => `${i.name.en} - ${i.quantity}`).join('\n'),
        stepsText: (existing.steps?.en || []).join('\n'),
        trending: Boolean(existing.trending),
      });
    }
  }, [existing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.titleEn.trim()) {
      showToast('Please enter an English recipe title', 'error');
      return;
    }

    const parsedIngs = form.ingredientsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line, i) => {
        const [name, qty] = line.split('-').map((s) => s.trim());
        return {
          id: `ing-${Date.now()}-${i}`,
          name: { en: name, hi: name, gu: name },
          quantity: qty || 'as needed',
          productId: 'prod-1',
        };
      });

    const parsedSteps = form.stepsText.split('\n').map((s) => s.trim()).filter(Boolean);

    upsertRecipe({
      id: existing ? existing.id : `rec-${Date.now()}`,
      slug: existing ? existing.slug : slugify(form.titleEn),
      title: {
        en: form.titleEn.trim(),
        hi: form.titleHi.trim() || form.titleEn.trim(),
        gu: form.titleGu.trim() || form.titleEn.trim(),
      },
      description: {
        en: form.descEn.trim() || 'An heirloom regional dish crafted at Rasoi Ghar.',
        hi: existing?.description?.hi || form.descEn.trim(),
        gu: existing?.description?.gu || form.descEn.trim(),
      },
      category: form.category,
      region: form.region,
      season: existing?.season || 'All Season',
      time: Number(form.time) || 30,
      servings: Number(form.servings) || 4,
      difficulty: form.difficulty,
      rating: existing?.rating || 4.8,
      reviewCount: existing?.reviewCount || 1,
      calories: Number(form.calories) || 240,
      dietary: existing?.dietary || ['Vegetarian'],
      image: form.image,
      author: form.author,
      trending: form.trending,
      featured: true,
      videoDuration: existing?.videoDuration || '09:00',
      ingredients: parsedIngs,
      steps: {
        en: parsedSteps,
        hi: existing?.steps?.hi || parsedSteps,
        gu: existing?.steps?.gu || parsedSteps,
      },
      tags: existing?.tags || [form.category, form.region.toLowerCase()],
    });

    showToast(existing ? 'Recipe updated!' : 'New recipe published to public site!');
    navigate('/admin/recipes');
  };

  return (
    <div>
      <Link to="/admin/recipes" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7F9676] hover:text-[#172B25] mb-3">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Recipes
      </Link>
      <AdminPageHeader
        title={existing ? 'Edit Recipe' : 'Add New Recipe'}
        subtitle="Create rich multilingual recipe content in English, Hindi, and Gujarati."
      />

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 sm:p-8 border border-[#172B25]/8 space-y-6 max-w-4xl">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Title (English) *</label>
            <input
              type="text"
              value={form.titleEn}
              onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Title (हिन्दी)</label>
            <input
              type="text"
              value={form.titleHi}
              onChange={(e) => setForm({ ...form, titleHi: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Title (ગુજરાતી)</label>
            <input
              type="text"
              value={form.titleGu}
              onChange={(e) => setForm({ ...form, titleGu: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Editorial Description</label>
          <textarea
            rows={2}
            value={form.descEn}
            onChange={(e) => setForm({ ...form, descEn: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm"
            >
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name.en}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Region</label>
            <input
              type="text"
              value={form.region}
              onChange={(e) => setForm({ ...form, region: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Time (min)</label>
            <input
              type="number"
              value={form.time}
              onChange={(e) => setForm({ ...form, time: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Difficulty</label>
            <select
              value={form.difficulty}
              onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Image Preset</label>
            <select
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm"
            >
              {IMAGE_PRESETS.map((p) => (
                <option key={p.value} value={p.value}>{p.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Chef / Author</label>
            <input
              type="text"
              value={form.author}
              onChange={(e) => setForm({ ...form, author: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">
              Ingredients (one per line: Name - Quantity)
            </label>
            <textarea
              rows={5}
              value={form.ingredientsText}
              onChange={(e) => setForm({ ...form, ingredientsText: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm font-mono"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">
              Method Steps (one step per line)
            </label>
            <textarea
              rows={5}
              value={form.stepsText}
              onChange={(e) => setForm({ ...form, stepsText: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm"
            />
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-sm text-[#172B25]">
          <input
            type="checkbox"
            checked={form.trending}
            onChange={(e) => setForm({ ...form, trending: e.target.checked })}
            className="accent-[#172B25] w-4 h-4"
          />
          Feature in Homepage Trending Recipes
        </label>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-semibold hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
          >
            <Save className="w-4 h-4" /> {existing ? 'Save Changes' : 'Publish Recipe'}
          </button>
          <Link to="/admin/recipes" className="px-6 py-3 rounded-full border border-[#172B25]/15 text-sm font-medium text-[#172B25]">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
