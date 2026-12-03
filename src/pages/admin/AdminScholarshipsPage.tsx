import React, { useMemo, useState } from 'react';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  EducationLevel,
  Scholarship,
  ScholarshipCategory,
  ScholarshipStatus,
} from '../../lib/types';
import { SCHOLARSHIP_CATEGORIES } from '../../services/mockData';
import { cn, formatCurrency, formatDate } from '../../lib/utils';
import { DataTable, DataTableColumn } from '../../components/shared/DataTable';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { FormInput, FormSelect, FormTextarea } from '../../components/shared/FormInput';

interface ScholarshipFormState {
  title: string;
  organization: string;
  providerWebsite: string;
  awardAmount: string;
  deadline: string;
  category: ScholarshipCategory;
  educationLevel: EducationLevel;
  major: string;
  state: string;
  eligibilitySummary: string;
  shortDescription: string;
  status: ScholarshipStatus;
  renewable: boolean;
  featured: boolean;
}

const DEFAULT_FORM: ScholarshipFormState = {
  title: '',
  organization: '',
  providerWebsite: 'https://example.org',
  awardAmount: '10000',
  deadline: '2027-05-15',
  category: 'Merit-Based',
  educationLevel: 'Undergraduate',
  major: 'All Majors',
  state: 'National',
  eligibilitySummary: '3.2+ GPA, full-time enrollment at an accredited university',
  shortDescription: '',
  status: 'Published',
  renewable: false,
  featured: false,
};

export function AdminScholarshipsPage() {
  const { scholarships, addScholarship, updateScholarship, deleteScholarship } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | ScholarshipStatus>('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ScholarshipFormState>(DEFAULT_FORM);
  const [formError, setFormError] = useState('');

  const filtered = useMemo(() => {
    return scholarships.filter((item) => {
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const text = `${item.title} ${item.organization} ${item.category} ${item.state}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [scholarships, search, statusFilter]);

  const openAddModal = () => {
    setEditingId(null);
    setForm(DEFAULT_FORM);
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (item: Scholarship) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      organization: item.organization,
      providerWebsite: item.providerWebsite,
      awardAmount: String(item.awardAmount),
      deadline: item.deadline,
      category: item.category,
      educationLevel: item.educationLevel,
      major: item.major,
      state: item.state,
      eligibilitySummary: item.eligibilitySummary,
      shortDescription: item.shortDescription,
      status: item.status,
      renewable: item.renewable,
      featured: item.featured,
    });
    setFormError('');
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAward = Number(form.awardAmount);
    if (!form.title.trim() || !form.organization.trim() || !numericAward || numericAward < 100) {
      setFormError('Please provide a title, sponsoring organization, and valid award amount.');
      return;
    }

    if (editingId) {
      updateScholarship(editingId, {
        title: form.title.trim(),
        organization: form.organization.trim(),
        providerWebsite: form.providerWebsite.trim(),
        awardAmount: numericAward,
        awardDisplay: formatCurrency(numericAward),
        deadline: form.deadline,
        category: form.category,
        educationLevel: form.educationLevel,
        major: form.major.trim() || 'All Majors',
        state: form.state.trim() || 'National',
        eligibilitySummary: form.eligibilitySummary.trim(),
        shortDescription: form.shortDescription.trim(),
        fullDescription: form.shortDescription.trim(),
        status: form.status,
        renewable: form.renewable,
        featured: form.featured,
      });
    } else {
      addScholarship({
        title: form.title.trim(),
        organization: form.organization.trim(),
        providerWebsite: form.providerWebsite.trim() || 'https://scholarpath.edu',
        providerBio: `${form.organization.trim()} sponsors verified scholarships for eligible students.`,
        awardAmount: numericAward,
        awardDisplay: formatCurrency(numericAward),
        renewable: form.renewable,
        deadline: form.deadline,
        category: form.category,
        educationLevel: form.educationLevel,
        major: form.major.trim() || 'All Majors',
        state: form.state.trim() || 'National',
        eligibilitySummary: form.eligibilitySummary.trim(),
        eligibilityTags: [form.category, form.educationLevel, form.state.trim() || 'National'],
        shortDescription:
          form.shortDescription.trim() ||
          'Supports students pursuing accredited higher education degrees.',
        fullDescription:
          form.shortDescription.trim() ||
          'Supports students pursuing accredited higher education degrees.',
        requirements: [
          form.eligibilitySummary.trim(),
          'Enrolled full-time at an accredited institution',
        ],
        requiredDocuments: [
          'Academic transcript',
          'Personal statement essay',
          'One letter of recommendation',
        ],
        applicationProcess: [
          'Confirm eligibility requirements',
          'Submit application packet before the posted deadline',
          'Recipients notified via official email',
        ],
        featured: form.featured,
        status: form.status,
      });
    }

    setModalOpen(false);
  };

  const columns: DataTableColumn<Scholarship>[] = [
    {
      key: 'title',
      header: 'Scholarship',
      render: (row) => (
        <div>
          <p className="font-semibold text-slate-900">{row.title}</p>
          <p className="text-xs text-slate-500 mt-0.5">
            {row.organization} · {row.category}
          </p>
        </div>
      ),
    },
    {
      key: 'award',
      header: 'Award',
      align: 'right',
      render: (row) => (
        <span className="font-mono font-semibold text-slate-900 tabular-nums whitespace-nowrap">
          {row.awardDisplay}
        </span>
      ),
    },
    {
      key: 'deadline',
      header: 'Deadline',
      render: (row) => (
        <span className="font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
          {formatDate(row.deadline)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <span
          className={cn(
            'text-xs font-semibold',
            row.status === 'Published' && 'text-emerald-700',
            row.status === 'Draft' && 'text-amber-700',
            row.status === 'Closed' && 'text-slate-500'
          )}
        >
          {row.status}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <div className="inline-flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => openEditModal(row)}
            aria-label={`Edit ${row.title}`}
            className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-slate-950 hover:bg-slate-50 cursor-pointer"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => deleteScholarship(row.id)}
            aria-label={`Delete ${row.title}`}
            className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-red-600 hover:border-red-200 hover:bg-red-50 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manage Scholarships</h1>
          <p className="mt-1 text-sm text-slate-600">
            Create, edit, publish, or remove scholarship listings across the public directory.
          </p>
        </div>
        <Button variant="primary" onClick={openAddModal}>
          <Plus className="h-4 w-4" />
          Add Scholarship
        </Button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search scholarships by title, provider, or category..."
            aria-label="Search admin scholarships"
            className="w-full h-10 pl-10 pr-4 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-blue-600"
          />
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit">
          {(['All', 'Published', 'Draft', 'Closed'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={cn(
                'px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer',
                statusFilter === status
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              )}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        keyExtractor={(row) => row.id}
        emptyTitle="No scholarships found"
        emptyDescription="Adjust your search query or add a new scholarship listing."
        emptyAction={
          <Button variant="primary" size="sm" onClick={openAddModal}>
            Add Scholarship
          </Button>
        }
      />

      {/* Add / Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Scholarship' : 'Add New Scholarship'}
        description="Changes save immediately and synchronize with the public scholarship catalog."
      >
        <form onSubmit={handleSave} className="space-y-4">
          {formError && (
            <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {formError}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormInput
              label="Scholarship Title"
              required
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            />
            <FormInput
              label="Sponsoring Organization"
              required
              value={form.organization}
              onChange={(e) => setForm((f) => ({ ...f, organization: e.target.value }))}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FormInput
              label="Award Amount (USD)"
              type="number"
              required
              value={form.awardAmount}
              onChange={(e) => setForm((f) => ({ ...f, awardAmount: e.target.value }))}
            />
            <FormInput
              label="Deadline"
              type="date"
              required
              value={form.deadline}
              onChange={(e) => setForm((f) => ({ ...f, deadline: e.target.value }))}
            />
            <FormSelect
              label="Status"
              value={form.status}
              onChange={(e) =>
                setForm((f) => ({ ...f, status: e.target.value as ScholarshipStatus }))
              }
              options={[
                { label: 'Published', value: 'Published' },
                { label: 'Draft', value: 'Draft' },
                { label: 'Closed', value: 'Closed' },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormSelect
              label="Category"
              value={form.category}
              onChange={(e) =>
                setForm((f) => ({ ...f, category: e.target.value as ScholarshipCategory }))
              }
              options={SCHOLARSHIP_CATEGORIES.map((c) => ({ label: c.name, value: c.name }))}
            />
            <FormSelect
              label="Education Level"
              value={form.educationLevel}
              onChange={(e) =>
                setForm((f) => ({ ...f, educationLevel: e.target.value as EducationLevel }))
              }
              options={[
                { label: 'High School Senior', value: 'High School Senior' },
                { label: 'Undergraduate', value: 'Undergraduate' },
                { label: 'Graduate', value: 'Graduate' },
                { label: 'Doctoral', value: 'Doctoral' },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormInput
              label="Eligible Major"
              value={form.major}
              onChange={(e) => setForm((f) => ({ ...f, major: e.target.value }))}
            />
            <FormInput
              label="State / Location"
              value={form.state}
              onChange={(e) => setForm((f) => ({ ...f, state: e.target.value }))}
            />
          </div>

          <FormInput
            label="Eligibility Summary"
            value={form.eligibilitySummary}
            onChange={(e) => setForm((f) => ({ ...f, eligibilitySummary: e.target.value }))}
          />

          <FormTextarea
            label="Description"
            value={form.shortDescription}
            onChange={(e) => setForm((f) => ({ ...f, shortDescription: e.target.value }))}
          />

          <div className="flex flex-wrap items-center gap-6 pt-1 text-sm text-slate-700">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.renewable}
                onChange={(e) => setForm((f) => ({ ...f, renewable: e.target.checked }))}
                className="h-4 w-4 accent-blue-600"
              />
              <span>Renewable annually</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
                className="h-4 w-4 accent-blue-600"
              />
              <span>Feature on Homepage</span>
            </label>
          </div>

          <div className="pt-4 border-t border-slate-200 flex justify-end gap-2.5">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              {editingId ? 'Save Changes' : 'Publish Scholarship'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
