import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ManagedStudent } from '../../lib/types';
import { cn, formatDate } from '../../lib/utils';
import { DataTable, DataTableColumn } from '../../components/shared/DataTable';
import { Modal } from '../../components/ui/Modal';

export function AdminStudentsPage() {
  const { managedStudents } = useApp();
  const [search, setSearch] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<ManagedStudent | null>(null);

  const filtered = useMemo(() => {
    if (!search.trim()) return managedStudents;
    const q = search.toLowerCase();
    return managedStudents.filter((s) =>
      `${s.name} ${s.email} ${s.major} ${s.state} ${s.educationLevel}`
        .toLowerCase()
        .includes(q)
    );
  }, [managedStudents, search]);

  const columns: DataTableColumn<ManagedStudent>[] = [
    {
      key: 'name',
      header: 'Student',
      render: (row) => (
        <div>
          <p className="font-semibold text-slate-900">{row.name}</p>
          <p className="text-xs text-slate-500">{row.email}</p>
        </div>
      ),
    },
    {
      key: 'academic',
      header: 'Level & Major',
      render: (row) => (
        <div>
          <p className="text-slate-900">{row.major}</p>
          <p className="text-xs text-slate-500">
            {row.educationLevel} · {row.state}
          </p>
        </div>
      ),
    },
    {
      key: 'gpa',
      header: 'GPA',
      align: 'right',
      render: (row) => (
        <span className="font-mono font-medium text-slate-900 tabular-nums">{row.gpa}</span>
      ),
    },
    {
      key: 'activity',
      header: 'Applications',
      align: 'right',
      render: (row) => (
        <span className="font-mono text-slate-800 tabular-nums">
          {row.applicationsCount} / {row.savedCount} saved
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Account Status',
      render: (row) => (
        <span
          className={cn(
            'text-xs font-semibold',
            row.status === 'Active' ? 'text-emerald-700' : 'text-amber-700'
          )}
        >
          {row.status}
        </span>
      ),
    },
    {
      key: 'action',
      header: '',
      align: 'right',
      render: (row) => (
        <button
          type="button"
          onClick={() => setSelectedStudent(row)}
          className="text-xs font-medium text-blue-600 hover:text-blue-800 cursor-pointer whitespace-nowrap"
        >
          View Profile
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Manage Students</h1>
        <p className="mt-1 text-sm text-slate-600">
          Review registered student profiles, application volume, and profile completion status.
        </p>
      </div>

      <div className="relative max-w-md">
        <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search students by name, major, or state..."
          aria-label="Search students"
          className="w-full h-10 pl-10 pr-4 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-blue-600"
        />
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        keyExtractor={(row) => row.id}
        emptyTitle="No matching students"
        emptyDescription="Try searching by another name, major, or state."
      />

      <Modal
        open={Boolean(selectedStudent)}
        onClose={() => setSelectedStudent(null)}
        title={selectedStudent?.name || 'Student Profile'}
        description={selectedStudent?.email}
        maxWidthClass="max-w-lg"
      >
        {selectedStudent && (
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-500">Education Level</p>
                <p className="font-medium text-slate-900 mt-0.5">
                  {selectedStudent.educationLevel}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">State</p>
                <p className="font-medium text-slate-900 mt-0.5">{selectedStudent.state}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Intended Major</p>
                <p className="font-medium text-slate-900 mt-0.5">{selectedStudent.major}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Cumulative GPA</p>
                <p className="font-mono font-semibold text-slate-900 mt-0.5 tabular-nums">
                  {selectedStudent.gpa}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Active Applications</p>
                <p className="font-mono font-semibold text-slate-900 mt-0.5 tabular-nums">
                  {selectedStudent.applicationsCount}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Joined Date</p>
                <p className="font-mono text-slate-900 mt-0.5 tabular-nums">
                  {formatDate(selectedStudent.joinedDate)}
                </p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
