'use client';
import * as React from 'react';
import { useState } from 'react';
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowUpDown, Download, Calendar, X } from 'lucide-react';
import { CSVLink } from 'react-csv';
import Link from 'next/link';
import { useEffect } from 'react';

// Enhanced columns with date column
const newRegColumns = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && 'indeterminate')
        }
        onCheckedChange={value => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={value => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'id',
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        className="p-0 pb-2 text-left text-lg font-bold text-[#1b1b1b] hover:bg-white"
      >
        Startup ID
        <ArrowUpDown className="ml-3 h-4 w-4 text-[#696969]" />
      </Button>
    ),
    cell: ({ row }) => (
      <div className="text-lg capitalize">{row.getValue('id') || 'na'}</div>
    ),
  },
  {
    accessorKey: 'startupName',
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        className="p-0 pb-2 text-left text-lg font-bold text-[#1b1b1b] hover:bg-white"
      >
        Startup Name
        <ArrowUpDown className="ml-3 h-4 w-4 text-[#696969]" />
      </Button>
    ),
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <img
          src={row?.original?.startupLogo}
          alt="Startup Logo"
          className="h-[40px] w-[40px] rounded-lg"
        />
        <div className="text-lg capitalize">
          {row.getValue('startupName') || 'na'}
        </div>
      </div>
    ),
  },
  {
    accessorKey: 'applicantName',
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="p-0 pb-2 text-left text-lg font-bold text-[#1b1b1b] hover:bg-white"
      >
        ApplicantName
      </Button>
    ),
    cell: ({ row }) => {
      const name = row.getValue('applicantName');
      return <div className="font-serif capitalize">{name || 'N/A'}</div>;
    },
  },
  {
    accessorKey: 'updatedAt',
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        className="p-0 pb-2 text-left text-lg font-bold text-[#1b1b1b] hover:bg-white"
      >
        Updated Date
        <ArrowUpDown className="ml-3 h-4 w-4 text-[#696969]" />
      </Button>
    ),
    cell: ({ row }) => {
      const date = row.getValue('updatedAt');
      if (!date) return <div className="text-gray-400">N/A</div>;

      const parsedDate = new Date(date);
      const formattedDate = parsedDate.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
      const formattedTime = parsedDate.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      });

      return (
        <div className="flex flex-col">
          <div className="text-sm font-medium">{formattedDate}</div>
          <div className="text-xs text-gray-500">{formattedTime}</div>
        </div>
      );
    },
  },
  {
    accessorKey: 'conceptNote',
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="p-0 pb-2 text-left text-lg font-bold text-[#1b1b1b] hover:bg-white"
      >
        ConceptNote
      </Button>
    ),
    cell: ({ row }) => (
      <a
        target="__blank"
        className="text-blue-600 underline hover:text-blue-800"
        href={row.getValue('conceptNote')}
      >
        Download Concept Note
      </a>
    ),
  },
  {
    accessorKey: 'id',
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="p-0 pb-2 text-lg font-bold text-[#1b1b1b] hover:bg-white"
      >
        Action
      </Button>
    ),
    cell: ({ row }) => {
      const id = row.getValue('id');
      const status = row.original.status;
      return (
        <Link
          href={`/admin/startup/${id}-${status || 'default-status'}`}
          className="mt-5 rounded-md bg-[#1E3A8A] px-4 py-2 text-white hover:bg-[#1E40AF] transition-colors"
        >
          View Details
        </Link>
      );
    },
  },
];

export function RegistrationTable({
  data = [],
  setPageIndex,
  pageIndex,
  setSearchParam,
  searchParam,
  setDateRange, // New prop for date range
  dateRange, // New prop for date range
}) {
  const [sorting, setSorting] = useState([]);
  const [columnFilters, setColumnFilters] = useState([]);
  const [columnVisibility, setColumnVisibility] = useState({});
  const [rowSelection, setRowSelection] = useState({});
  const [csvData, setCsvData] = useState([]);
  const [csvFileName, setCsvFileName] = useState('');

  // Date range states
  const [fromDate, setFromDate] = useState(dateRange?.from || '');
  const [toDate, setToDate] = useState(dateRange?.to || '');

  const table = useReactTable({
    data: data?.data || [],
    columns: newRegColumns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
    initialState: { pagination: { pageSize: 8 } },
  });

  const totalPages = Math.ceil((data?.pagination?.paramTotalCount || 0) / 8);
  const hasNextPage = pageIndex < totalPages;
  const hasPreviousPage = pageIndex > 1;

  // Handle date range filter
  const handleDateRangeFilter = () => {
    if (fromDate && toDate) {
      setDateRange({ startDate: fromDate, endDate: toDate });
      setPageIndex(1); // Reset to first page
    }
  };

  // Clear date range filter
  const clearDateRangeFilter = () => {
    setFromDate('');
    setToDate('');
    setDateRange({ startDate: '', endDate: '' });
    setPageIndex(1);
  };

  // Prepare CSV data
  const prepareCSVData = () => {
    if (!data?.data || data.data.length === 0) {
      return [];
    }

    return data.data.map((item, index) => ({
      'S.No': ((pageIndex - 1) * 8) + index + 1,
      'Startup ID': item.id || 'N/A',
      'Startup Name': item.startupName || 'N/A',
      'Applicant Name': item.applicantName || 'N/A',
      'Updated Date': item.updatedAt ? new Date(item.updatedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }) : 'N/A',
      'Updated Time': item.updatedAt ? new Date(item.updatedAt).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }) : 'N/A',
      'Concept Note': item.conceptNote || 'N/A',
      'Status': item.status || 'N/A',
    }));
  };

  // Handle CSV download
  const handleCSVDownload = () => {
    const csvDataToDownload = prepareCSVData();
    setCsvData(csvDataToDownload);

    // Generate filename with current date and time
    const now = new Date();
    const timestamp = now.toISOString().split('T')[0];
    setCsvFileName(`startup_registrations_${timestamp}.csv`);

    // Trigger download after state update
    setTimeout(() => {
      document.getElementById('csv-download-link').click();
    }, 100);
  };

  // CSV headers
  const csvHeaders = [
    { label: 'S.No', key: 'S.No' },
    { label: 'Startup ID', key: 'Startup ID' },
    { label: 'Startup Name', key: 'Startup Name' },
    { label: 'Applicant Name', key: 'Applicant Name' },
    { label: 'Updated Date', key: 'Updated Date' },
    { label: 'Updated Time', key: 'Updated Time' },
    { label: 'Concept Note', key: 'Concept Note' },
    { label: 'Status', key: 'Status' },
  ];

  return (
    <div className="flex h-full w-full flex-col bg-gradient-to-br from-slate-50 to-white shadow-xl rounded-xl border border-slate-200/60">
      {/* Header Section */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-slate-200/60 p-4 sm:p-6 rounded-t-xl">
        <div className="flex flex-col gap-4">
          {/* Search and Total Records Row */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <svg
                  className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <Input
                  placeholder="Search by name..."
                  value={searchParam}
                  onChange={event => setSearchParam(event.target.value.toString())}
                  className="h-11 w-full pl-10 pr-4 rounded-lg border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 shadow-sm"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-100/50 px-3 py-2 rounded-lg">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="font-medium">
                  {data?.pagination?.paramTotalCount || 0} Total Records
                </span>
              </div>
            </div>
          </div>

          {/* Date Range Filter and CSV Download Row */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Date Range Filter */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-slate-500" />
                <span className="text-sm text-slate-600 font-medium">Date Range:</span>
              </div>
              <div className="flex items-center gap-2">
                <Input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="h-9 w-auto text-sm border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20"
                />
                <span className="text-slate-400">to</span>
                <Input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="h-9 w-auto text-sm border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20"
                />
                <Button
                  onClick={handleDateRangeFilter}
                  size="sm"
                  className="h-9 px-3 bg-blue-600 hover:bg-blue-700 text-white"
                  disabled={!fromDate || !toDate}
                >
                  Apply
                </Button>
                {(fromDate || toDate) && (
                  <Button
                    onClick={clearDateRangeFilter}
                    size="sm"
                    variant="outline"
                    className="h-9 px-2 border-slate-300 hover:bg-slate-100"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>

            {/* CSV Download Button */}
            <Button
              onClick={handleCSVDownload}
              disabled={!data?.data || data.data.length === 0}
              variant="outline"
              size="sm"
              className="border-green-300 text-green-700 hover:bg-green-50 hover:border-green-400"
            >
              <Download className="h-4 w-4 mr-2" />
              Download CSV
            </Button>
          </div>

          {/* Active Filters Display */}
          {(fromDate && toDate) && (
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-600">Active filters:</span>
              <div className="flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-md">
                <Calendar className="h-3 w-3" />
                <span>{fromDate} to {toDate}</span>
                <button
                  onClick={clearDateRangeFilter}
                  className="ml-1 hover:bg-blue-200 rounded-full p-0.5"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Table Section */}
      <div className="relative flex-1 overflow-hidden">
        <div className="h-[450px] overflow-auto scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-slate-100">
          <Table>
            {/* Fixed Header with Enhanced Styling */}
            <TableHeader className="sticky top-0 z-10">
              <TableRow className="border-b border-slate-200 bg-gradient-to-r from-slate-50 to-slate-100/80 backdrop-blur-sm">
                {table.getHeaderGroups()[0].headers.map(header => (
                  <TableHead
                    key={header.id}
                    className="h-12 bg-gradient-to-r from-slate-50 to-slate-100/80 font-semibold text-slate-700 text-sm tracking-wide [&:has([role=checkbox])]:pr-0 border-r border-slate-200/50 last:border-r-0 shadow-sm"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>

            <TableBody>
              {table.getRowModel().rows.length ? (
                table.getRowModel().rows.map((row, index) => (
                  <TableRow
                    key={row.id}
                    className={`
                      border-b border-slate-200/50 transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-indigo-50/30 hover:shadow-sm
                      ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}
                      ${row.getIsSelected() ? 'bg-blue-50/70 border-blue-200' : ''}
                    `}
                    data-state={row.getIsSelected() && 'selected'}
                  >
                    {row.getVisibleCells().map(cell => (
                      <TableCell
                        key={cell.id}
                        className="p-4 text-slate-700 border-r border-slate-200/30 last:border-r-0 transition-colors duration-200"
                      >
                        <div className="min-w-0 break-words">
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext(),
                          )}
                        </div>
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={table.getAllColumns().length}
                    className="h-32 text-center"
                  >
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
                        <svg
                          className="w-8 h-8 text-slate-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          />
                        </svg>
                      </div>
                      <div className="text-center">
                        <p className="text-slate-500 font-medium">No results found</p>
                        <p className="text-slate-400 text-sm mt-1">Try adjusting your search criteria</p>
                      </div>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Enhanced Footer with Responsive Pagination */}
      <div className="border-t border-slate-200/60 bg-white/80 backdrop-blur-sm p-4 sm:p-6 rounded-b-xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span>
                <span className="font-semibold text-slate-700">
                  {data?.pagination?.paramTotalCount || 0}
                </span>{' '}
                total records
              </span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-slate-300"></div>
            <div className="flex items-center gap-2">
              <span>Page</span>
              <span className="font-semibold text-slate-700 bg-slate-100 px-2 py-1 rounded-md min-w-[2rem] text-center">
                {pageIndex}
              </span>
              <span>of</span>
              <span className="font-semibold text-slate-700">
                {totalPages || 1}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPageIndex(prevPage => prevPage - 1)}
              disabled={!hasPreviousPage}
              className="h-9 px-3 sm:px-4 font-medium transition-all duration-200 hover:bg-slate-100 hover:border-slate-400 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="hidden sm:inline">Previous</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={!hasNextPage}
              onClick={() => setPageIndex(prevIndex => prevIndex + 1)}
              className="h-9 px-3 sm:px-4 font-medium transition-all duration-200 hover:bg-slate-100 hover:border-slate-400 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <span className="hidden sm:inline">Next</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Button>
          </div>
        </div>
      </div>

      {/* Hidden CSV Link */}
      <CSVLink
        id="csv-download-link"
        data={csvData}
        headers={csvHeaders}
        filename={csvFileName}
        className="hidden"
      />
    </div>
  );
}