import React, { useMemo, useState } from 'react';
import { Plus, Search, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { College } from '../../lib/types';
import { ASSET_IMAGES } from '../../services/mockData';
import { formatCurrency } from '../../lib/utils';
import { DataTable, DataTableColumn } from '../../components/shared/DataTable';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { FormInput, FormSelect, FormTextarea } from '../../components/shared/FormInput';

export function AdminCollegesPage() {
  const { colleges, addCollege, deleteCollege } = useApp();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [type, setType] = useState<College['type']>('Private Research');
  const [tuition, setTuition] = useState('48000');
  const [avgAid, setAvgAid] = useState('34000');
  const [acceptanceRate, setAcceptanceRate] = useState('14.5');
  const [description, setDescription] = useState('');

  const filtered = useMemo(() => {
    if (!search.trim()) return colleges;
    const q = search.toLowerCase();
    return colleges.filter((c) =>
      `${c.name} ${c.city} ${c.state} ${c.type}`.toLowerCase().includes(q)
    );
  }, [colleges, search]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !city.trim() || !state.trim()) return;
    addCollege({
      name: name.trim(),
      city: city.trim(),
      state: state.trim(),
      type,
      image: ASSET_IMAGES.michiganHall,
      acceptanceRate: Number(acceptanceRate) || 20,
      tuitionAnnual: Number(tuition) || 40000,
      avgFinancialAid: Number(avgAid) || 25000,
      enrollment: 18500,
      graduationRate: 91,
      description:
        description.trim() ||
        'Accredited higher education institution offering need-based and merit institutional grants.',
      topMajors: ['Computer Science', 'Economics', 'Biology', 'Engineering'],
      scholarshipPrograms: [
        {
          name: 'Institutional Opportunity Grant',
          amount: `Average ${formatCurrency(Number(avgAid) || 25000)}/year`,
          criteria: 'Awarded based on demonstrated financial need and academic merit.',
        },
      ],
      featured: false,
      website: 'https://scholarpath.edu',
    });
    setName('');
    setCity('');
    setState('');
    setDescription('');
    setModalOpen(false);
  };

  const columns: DataTableColumn<College>[] = [
    {
      key: 'name',
      header: 'Institution',
      render: (row) => (
        <div>
          <p className="font-semibold text-slate-900">{row.name}</p>
          <p className="text-xs text-slate-500">
            {row.city}, {row.state} · {row.type}
          </p>
        </div>
      ),
    },
    {
      key: 'tuition',
      header: 'Annual Tuition',
      align: 'right',
      render: (row) => (
        <span className="font-mono text-slate-800 tabular-nums whitespace-nowrap">
          {formatCurrency(row.tuitionAnnual)}
        </span>
      ),
    },
    {
      key: 'aid',
      header: 'Avg. Financial Aid',
      align: 'right',
      render: (row) => (
        <span className="font-mono font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
          {formatCurrency(row.avgFinancialAid)}
        </span>
      ),
    },
    {
      key: 'acceptance',
      header: 'Acceptance',
      align: 'right',
      render: (row) => (
        <span className="font-mono text-slate-700 tabular-nums">{row.acceptanceRate}%</span>
      ),
    },
    {
      key: 'actions',
      header: '',
      align: 'right',
      render: (row) => (
        <button
          type="button"
          onClick={() => deleteCollege(row.id)}
          aria-label={`Remove ${row.name}`}
          className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-red-600 hover:border-red-200 hover:bg-red-50 cursor-pointer"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manage Colleges</h1>
          <p className="mt-1 text-sm text-slate-600">
            Maintain university directory records, tuition benchmarks, and institutional financial aid data.
          </p>
        </div>
        <Button variant="primary" onClick={() => setModalOpen(true)}>
          <Plus className="h-4 w-4" />
          Add College
        </Button>
      </div>

      <div className="relative max-w-md">
        <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search colleges by name, city, or state..."
          aria-label="Search admin colleges"
          className="w-full h-10 pl-10 pr-4 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-blue-600"
        />
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        keyExtractor={(row) => row.id}
        emptyTitle="No colleges found"
        emptyDescription="Add a college profile to expand the directory."
      />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add University Profile"
        description="Added universities appear immediately in the public Find Colleges directory."
      >
        <form onSubmit={handleAdd} className="space-y-4">
          <FormInput
            label="Institution Name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. University of North Carolina at Chapel Hill"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormInput
              label="City"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
            <FormInput
              label="State"
              required
              value={state}
              onChange={(e) => setState(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FormSelect
              label="Type"
              value={type}
              onChange={(e) => setType(e.target.value as College['type'])}
              options={[
                { label: 'Private Research', value: 'Private Research' },
                { label: 'Public Research', value: 'Public Research' },
                { label: 'Technical Institute', value: 'Technical Institute' },
                { label: 'Liberal Arts', value: 'Liberal Arts' },
              ]}
            />
            <FormInput
              label="Annual Tuition ($)"
              type="number"
              value={tuition}
              onChange={(e) => setTuition(e.target.value)}
            />
            <FormInput
              label="Avg. Aid ($)"
              type="number"
              value={avgAid}
              onChange={(e) => setAvgAid(e.target.value)}
            />
          </div>
          <FormInput
            label="Acceptance Rate (%)"
            type="number"
            step="0.1"
            value={acceptanceRate}
            onChange={(e) => setAcceptanceRate(e.target.value)}
          />
          <FormTextarea
            label="Institutional Overview"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <div className="pt-4 border-t border-slate-200 flex justify-end gap-2.5">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Add College
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
