import React, { useState, useEffect } from 'react';
import { Tag, Plus, RefreshCw, CheckCircle2, AlertCircle, Database, Search } from 'lucide-react';
import apiService from '../services/api';
import { LoadingState, ErrorState, EmptyState, SectionHeader } from '../components/common/FeedbackStates';

export const ImageTags = () => {
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Form submission state for POST /api/image-tags
  const [formData, setFormData] = useState({
    image_id: '',
    clothing_type: '',
    pattern: '',
    primary_colour: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState(null);

  const fetchTags = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiService.getImageTags();
      // Normalize array or { data: [...] }
      if (Array.isArray(res)) {
        setTags(res);
      } else if (res && Array.isArray(res.data)) {
        setTags(res.data);
      } else if (res && Array.isArray(res.tags)) {
        setTags(res.tags);
      } else if (typeof res === 'object') {
        // Handle keyed dict
        setTags(Object.entries(res).map(([k, v]) => ({ id: k, ...v })));
      } else {
        setTags([]);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch image tags from /api/image-tags');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTags();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.clothing_type) {
      setSubmitMessage({ type: 'error', text: 'Clothing type is required.' });
      return;
    }

    setSubmitting(true);
    setSubmitMessage(null);

    try {
      // Send POST request to /api/image-tags
      await apiService.addImageTag(formData);
      setSubmitMessage({ type: 'success', text: 'Image tag record added successfully!' });
      
      // Reset form
      setFormData({
        image_id: '',
        clothing_type: '',
        pattern: '',
        primary_colour: '',
      });

      // Refresh list to show newly added record
      fetchTags();
    } catch (err) {
      setSubmitMessage({
        type: 'error',
        text: err.message || 'Failed to post new image tag record to backend.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  // Filter tags by search term
  const filteredTags = tags.filter((item) => {
    const term = searchTerm.toLowerCase();
    const id = String(item.image_id || item.id || '').toLowerCase();
    const type = String(item.clothing_type || item.category || '').toLowerCase();
    const pat = String(item.pattern || '').toLowerCase();
    const col = String(item.primary_colour || item.colour || item.color || '').toLowerCase();

    return id.includes(term) || type.includes(term) || pat.includes(term) || col.includes(term);
  });

  return (
    <div className="space-y-8 animate-fadeIn">
      <SectionHeader 
        title="Fashion Image Tags & Dataset Management"
        subtitle="Inspect ground-truth and CLIP-classified fashion image tags, and submit new records via POST /api/image-tags."
        badge="Dataset Repository"
        action={
          <button
            onClick={fetchTags}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-fashion-border rounded-lg text-zinc-700 hover:bg-cream-100 shadow-sm"
          >
            <RefreshCw className="w-3.5 h-3.5 text-zinc-500" />
            Reload Dataset
          </button>
        }
      />

      {/* Top Section: Form to Add Image Tag */}
      <div className="bg-white rounded-3xl border border-fashion-border p-6 md:p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center">
            <Plus className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-serif text-lg font-bold text-zinc-900">
              Add New Image Tag Record
            </h3>
            <p className="text-xs text-zinc-500">
              Dispatches payload to Flask endpoint: <code className="font-mono bg-cream-100 px-1 py-0.5 rounded">POST /api/image-tags</code>
            </p>
          </div>
        </div>

        {submitMessage && (
          <div className={`mt-4 p-3 rounded-xl text-xs flex items-center gap-2 ${
            submitMessage.type === 'success' 
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' 
              : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}>
            {submitMessage.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
            )}
            <span>{submitMessage.text}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
              Image ID / Filename
            </label>
            <input 
              type="text"
              name="image_id"
              value={formData.image_id}
              onChange={handleInputChange}
              placeholder="e.g. img_04289.jpg"
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-fashion-border bg-cream-50/40 text-zinc-900 focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
              Clothing Type *
            </label>
            <input 
              type="text"
              name="clothing_type"
              required
              value={formData.clothing_type}
              onChange={handleInputChange}
              placeholder="e.g. Blazer, Dress, Hoodie"
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-fashion-border bg-cream-50/40 text-zinc-900 focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
              Pattern / Print
            </label>
            <input 
              type="text"
              name="pattern"
              value={formData.pattern}
              onChange={handleInputChange}
              placeholder="e.g. Solid, Striped, Floral"
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-fashion-border bg-cream-50/40 text-zinc-900 focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-600 mb-1.5">
              Primary Colour
            </label>
            <input 
              type="text"
              name="primary_colour"
              value={formData.primary_colour}
              onChange={handleInputChange}
              placeholder="e.g. Beige, Lavender, Navy"
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-fashion-border bg-cream-50/40 text-zinc-900 focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500 transition-colors"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-4 flex justify-end pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs tracking-wider uppercase transition-colors shadow-sm disabled:opacity-60 flex items-center gap-2"
            >
              {submitting ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Image Tag Record</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Dataset Table with Search Filter */}
      <div className="bg-white rounded-3xl border border-fashion-border shadow-sm overflow-hidden">
        <div className="p-5 border-b border-fashion-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-base font-bold text-zinc-900">
              Tagged Fashion Records
            </h3>
            <p className="text-xs text-zinc-500">
              Viewing {filteredTags.length} records retrieved from backend
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5" />
            <input 
              type="text"
              placeholder="Filter by type, color, ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-fashion-border bg-cream-50/50 text-zinc-800 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-500/30"
            />
          </div>
        </div>

        {loading ? (
          <div className="p-10">
            <LoadingState message="Fetching image tag records from /api/image-tags..." />
          </div>
        ) : error && tags.length === 0 ? (
          <div className="p-8">
            <ErrorState message={error} onRetry={fetchTags} />
          </div>
        ) : filteredTags.length === 0 ? (
          <div className="p-10">
            <EmptyState 
              title="No image tags found" 
              message={searchTerm ? "No records matched your search query." : "No records exist in the image-tags dataset yet."} 
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-cream-50/70 border-b border-zinc-200 text-zinc-500 font-semibold uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">#</th>
                  <th className="py-3 px-4">Image ID</th>
                  <th className="py-3 px-4">Clothing Type</th>
                  <th className="py-3 px-4">Pattern</th>
                  <th className="py-3 px-4">Primary Colour</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {filteredTags.map((tag, idx) => (
                  <tr key={tag.id || tag.image_id || idx} className="hover:bg-cream-50/40 transition-colors">
                    <td className="py-3 px-4 font-mono text-zinc-400">{idx + 1}</td>
                    <td className="py-3 px-4 font-mono font-medium text-zinc-900">
                      {tag.image_id || tag.id || `IMG_${idx+1}`}
                    </td>
                    <td className="py-3 px-4 font-semibold text-zinc-800 capitalize">
                      {tag.clothing_type || tag.category || '-'}
                    </td>
                    <td className="py-3 px-4 text-zinc-600 capitalize">
                      {tag.pattern || '-'}
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-zinc-700 bg-lavender-50 border border-lavender-200/80 capitalize font-medium">
                        <span 
                          className="w-2 h-2 rounded-full border border-black/10"
                          style={{ 
                            backgroundColor: (tag.primary_colour || tag.colour || tag.color || '').toLowerCase() || '#CCC' 
                          }}
                        />
                        {tag.primary_colour || tag.colour || tag.color || '-'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
