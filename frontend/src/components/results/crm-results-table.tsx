'use client';

import { useState, useMemo } from 'react';
import { ArrowUpDown, ChevronLeft, ChevronRight, User, Mail, Phone, Building, MapPin, Globe, ShieldCheck, Calendar } from 'lucide-react';
import { SearchToolbar } from './search-toolbar';

interface RecordData {
  created_at?: string;
  name?: string;
  email?: string;
  country_code?: string;
  mobile_without_country_code?: string;
  mobile?: string;
  phone?: string;
  company?: string;
  city?: string;
  state?: string;
  country?: string;
  lead_owner?: string;
  crm_status?: string;
  crm_note?: string;
  data_source?: string;
  possession_time?: string;
  description?: string;
  confidence?: number;
}

interface CRMResultsTableProps {
  records: RecordData[];
}

type SortField =
  | 'created_at'
  | 'name'
  | 'email'
  | 'country_code'
  | 'mobile_without_country_code'
  | 'company'
  | 'city'
  | 'state'
  | 'country'
  | 'lead_owner'
  | 'crm_status'
  | 'crm_note'
  | 'data_source'
  | 'possession_time'
  | 'description'
  | 'confidence';

type SortOrder = 'asc' | 'desc';

export function CRMResultsTable({ records }: CRMResultsTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Handles sort toggle
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
    setCurrentPage(1);
  };

  // Filtered and Sorted records
  const processedRecords = useMemo(() => {
    let result = [...records];

    // Search filter
    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase();
      result = result.filter((r) => {
        return (
          String(r.name || '').toLowerCase().includes(term) ||
          String(r.email || '').toLowerCase().includes(term) ||
          String(r.mobile_without_country_code || r.mobile || r.phone || '').toLowerCase().includes(term) ||
          String(r.company || '').toLowerCase().includes(term) ||
          String(r.city || '').toLowerCase().includes(term) ||
          String(r.state || '').toLowerCase().includes(term) ||
          String(r.country || '').toLowerCase().includes(term) ||
          String(r.lead_owner || '').toLowerCase().includes(term) ||
          String(r.crm_note || '').toLowerCase().includes(term) ||
          String(r.data_source || '').toLowerCase().includes(term) ||
          String(r.description || '').toLowerCase().includes(term)
        );
      });
    }

    // Sort
    result.sort((a: any, b: any) => {
      let valA = a[sortField] ?? '';
      let valB = b[sortField] ?? '';

      if (sortField === 'mobile_without_country_code') {
        valA = a.mobile_without_country_code || a.mobile || a.phone || '';
        valB = b.mobile_without_country_code || b.mobile || b.phone || '';
      }

      if (typeof valA === 'string') {
        return sortOrder === 'asc'
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      } else {
        return sortOrder === 'asc'
          ? (valA as number) - (valB as number)
          : (valB as number) - (valA as number);
      }
    });

    return result;
  }, [records, searchTerm, sortField, sortOrder]);

  // Pagination bounds
  const totalItems = processedRecords.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const paginatedRecords = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return processedRecords.slice(startIndex, startIndex + itemsPerPage);
  }, [processedRecords, currentPage]);

  const startRange = totalItems > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0;
  const endRange = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="space-y-4">
      {/* Search Toolbar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <SearchToolbar value={searchTerm} onChange={(val) => { setSearchTerm(val); setCurrentPage(1); }} />
      </div>

      {/* Table container with horizontal scroll support */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[2000px] border-collapse text-left text-sm text-slate-600">
            <thead className="border-b border-slate-100 bg-slate-50/75 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="cursor-pointer px-6 py-4 transition hover:bg-slate-100/50 hover:text-slate-900" onClick={() => handleSort('created_at')}>
                  <div className="flex items-center gap-1.5">
                    Created At <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="cursor-pointer px-6 py-4 transition hover:bg-slate-100/50 hover:text-slate-900" onClick={() => handleSort('name')}>
                  <div className="flex items-center gap-1.5">
                    Name <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="cursor-pointer px-6 py-4 transition hover:bg-slate-100/50 hover:text-slate-900" onClick={() => handleSort('email')}>
                  <div className="flex items-center gap-1.5">
                    Email <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="cursor-pointer px-6 py-4 transition hover:bg-slate-100/50 hover:text-slate-900" onClick={() => handleSort('country_code')}>
                  <div className="flex items-center gap-1.5">
                    Code <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="cursor-pointer px-6 py-4 transition hover:bg-slate-100/50 hover:text-slate-900" onClick={() => handleSort('mobile_without_country_code')}>
                  <div className="flex items-center gap-1.5">
                    Phone <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="cursor-pointer px-6 py-4 transition hover:bg-slate-100/50 hover:text-slate-900" onClick={() => handleSort('company')}>
                  <div className="flex items-center gap-1.5">
                    Company <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="cursor-pointer px-6 py-4 transition hover:bg-slate-100/50 hover:text-slate-900" onClick={() => handleSort('city')}>
                  <div className="flex items-center gap-1.5">
                    City <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="cursor-pointer px-6 py-4 transition hover:bg-slate-100/50 hover:text-slate-900" onClick={() => handleSort('state')}>
                  <div className="flex items-center gap-1.5">
                    State <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="cursor-pointer px-6 py-4 transition hover:bg-slate-100/50 hover:text-slate-900" onClick={() => handleSort('country')}>
                  <div className="flex items-center gap-1.5">
                    Country <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="cursor-pointer px-6 py-4 transition hover:bg-slate-100/50 hover:text-slate-900" onClick={() => handleSort('lead_owner')}>
                  <div className="flex items-center gap-1.5">
                    Lead Owner <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="cursor-pointer px-6 py-4 transition hover:bg-slate-100/50 hover:text-slate-900" onClick={() => handleSort('crm_status')}>
                  <div className="flex items-center gap-1.5">
                    CRM Status <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="cursor-pointer px-6 py-4 transition hover:bg-slate-100/50 hover:text-slate-900" onClick={() => handleSort('data_source')}>
                  <div className="flex items-center gap-1.5">
                    Data Source <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="cursor-pointer px-6 py-4 transition hover:bg-slate-100/50 hover:text-slate-900" onClick={() => handleSort('possession_time')}>
                  <div className="flex items-center gap-1.5">
                    Possession Time <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="cursor-pointer px-6 py-4 transition hover:bg-slate-100/50 hover:text-slate-900" onClick={() => handleSort('description')}>
                  <div className="flex items-center gap-1.5">
                    Description <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="px-6 py-4">CRM Note</th>
                <th className="cursor-pointer px-6 py-4 transition hover:bg-slate-100/50 hover:text-slate-900" onClick={() => handleSort('confidence')}>
                  <div className="flex items-center gap-1.5">
                    Confidence <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedRecords.length === 0 ? (
                <tr>
                  <td colSpan={16} className="px-6 py-10 text-center font-medium text-slate-400">
                    No matching records found.
                  </td>
                </tr>
              ) : (
                paginatedRecords.map((r, i) => (
                  <tr key={i} className="transition hover:bg-slate-50/50">
                    {/* Created At */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" />
                        {r.created_at || '—'}
                      </div>
                    </td>

                    {/* Name */}
                    <td className="px-6 py-4 font-medium text-slate-900 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                          <User className="h-3.5 w-3.5" />
                        </span>
                        {r.name || '—'}
                      </div>
                    </td>

                    {/* Email */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Mail className="h-3.5 w-3.5 text-slate-400" />
                        {r.email || '—'}
                      </div>
                    </td>

                    {/* Country Code */}
                    <td className="px-6 py-4 font-semibold text-slate-700 whitespace-nowrap">
                      {r.country_code || '—'}
                    </td>

                    {/* Phone / Mobile */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 text-slate-400" />
                        {r.mobile_without_country_code || r.mobile || r.phone || '—'}
                      </div>
                    </td>

                    {/* Company */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Building className="h-3.5 w-3.5 text-slate-400" />
                        {r.company || '—'}
                      </div>
                    </td>

                    {/* City */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-slate-400" />
                        {r.city || '—'}
                      </div>
                    </td>

                    {/* State */}
                    <td className="px-6 py-4 text-slate-700 whitespace-nowrap">
                      {r.state || '—'}
                    </td>

                    {/* Country */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Globe className="h-3.5 w-3.5 text-slate-400" />
                        {r.country || '—'}
                      </div>
                    </td>

                    {/* Lead Owner */}
                    <td className="px-6 py-4 text-slate-700 font-medium whitespace-nowrap">
                      {r.lead_owner || '—'}
                    </td>

                    {/* CRM Status */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-2.5 py-0.5 text-xs font-semibold text-violet-700 border border-violet-100 shadow-sm">
                        <ShieldCheck className="h-3 w-3" /> {r.crm_status || 'GOOD_LEAD_FOLLOW_UP'}
                      </span>
                    </td>

                    {/* Data Source */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      {r.data_source ? (
                        <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-800">
                          {r.data_source}
                        </span>
                      ) : (
                        '—'
                      )}
                    </td>

                    {/* Possession Time */}
                    <td className="px-6 py-4 text-slate-700 whitespace-nowrap">
                      {r.possession_time || '—'}
                    </td>

                    {/* Description */}
                    <td className="px-6 py-4 text-slate-500 max-w-[200px] truncate" title={r.description}>
                      {r.description || '—'}
                    </td>

                    {/* CRM Note */}
                    <td className="px-6 py-4 text-slate-500 max-w-[250px] truncate" title={r.crm_note}>
                      {r.crm_note || '—'}
                    </td>

                    {/* Confidence */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      {(() => {
                        const confidence = r.confidence ?? 100;
                        if (confidence >= 85) {
                          return (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 border border-emerald-100 shadow-sm">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                              🟢 High ({confidence}%)
                            </span>
                          );
                        } else if (confidence >= 60) {
                          return (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 border border-amber-100 shadow-sm">
                              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                              🟡 Medium ({confidence}%)
                            </span>
                          );
                        } else {
                          return (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 border border-rose-100 shadow-sm">
                              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                              🔴 Low ({confidence}%)
                            </span>
                          );
                        }
                      })()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer / Pagination */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/50 px-6 py-4 text-xs font-medium text-slate-500">
          <span>
            Showing <strong className="text-slate-900">{startRange}–{endRange}</strong> of{' '}
            <strong className="text-slate-900">{totalItems}</strong> records
          </span>

          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white transition hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white transition hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
