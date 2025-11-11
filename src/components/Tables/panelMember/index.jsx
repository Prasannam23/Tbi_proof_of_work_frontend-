'use client';
import React, { useState, useEffect } from 'react';
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { ArrowUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import DeleteModal from '@/modals/deleteModal';
import CustomModal from '@/modals/CustomModal';
import { useDispatch } from 'react-redux';
import { deleteActivity } from '@/store/Action/dashboardActions';


const ROW_OPTIONS = [10, 25, 50, 75, 100];


const COLUMN_DEFINITIONS = {
  activityTable: [
    {
      id: 'select',
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && 'indeterminate')}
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
      accessorKey: 'title',
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className="p-0 pb-2 text-left text-lg font-bold text-[#1b1b1b] hover:bg-white"
        >
          Activity
          <ArrowUpDown className="ml-3 h-4 w-4 text-[#696969]" />
        </Button>
      ),
      cell: ({ row }) => <div className="lowercase">{row.getValue('title')}</div>,
    },
    {
      accessorKey: 'assignedTo',
      header: () => (
        <Button
          variant="ghost"
          className="p-0 pb-2 text-left text-lg font-bold text-[#1b1b1b] hover:bg-white"
        >
          Assign To
        </Button>
      ),
      cell: ({ row }) => {
        const assignedTo = row.getValue('assignedTo');
        return <div className="capitalize">{assignedTo || 'N/A'}</div>;
      },
    },
    {
      accessorKey: 'date',
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className="p-0 pb-2 pl-2 text-lg font-bold text-[#1b1b1b] hover:bg-white"
        >
          Task Date
          <ArrowUpDown className="h-4 w-4 text-[#696969]" />
        </Button>
      ),
      cell: ({ row }) => (
        <div className="ml-6 h-8 pt-3 text-left">{row.getValue('date')}</div>
      ),
      sortingFn: (rowA, rowB, columnId) => {
        const [dayA, monthA] = rowA.getValue(columnId).split('/').map(Number);
        const [dayB, monthB] = rowB.getValue(columnId).split('/').map(Number);
        const dateA = new Date(2024, monthA - 1, dayA);
        const dateB = new Date(2024, monthB - 1, dayB);
        return dateA.getTime() - dateB.getTime();
      },
    },
    {
      accessorKey: 'description',
      header: () => (
        <Button
          variant="ghost"
          className="p-0 pb-2 text-left text-lg font-bold text-[#1b1b1b] hover:bg-white"
        >
          Description
        </Button>
      ),
      cell: ({ row }) => <div>{row.getValue('description')}</div>,
    },
    {
      accessorKey: 'createdDate',
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className="p-0 pb-2 text-lg font-bold text-[#1b1b1b] hover:bg-white"
        >
          Added On
          <ArrowUpDown className="ml-3 h-4 w-4 text-[#696969]" />
        </Button>
      ),
      cell: ({ row }) => (
        <div className="ml-6 h-8 pt-3 text-left">
          {row.getValue('createdDate')}
        </div>
      ),
      sortingFn: (rowA, rowB, columnId) => {
        const [dayA, monthA] = rowA.getValue(columnId).split('/').map(Number);
        const [dayB, monthB] = rowB.getValue(columnId).split('/').map(Number);
        const dateA = new Date(2024, monthA - 1, dayA);
        const dateB = new Date(2024, monthB - 1, dayB);
        return dateA.getTime() - dateB.getTime();
      },
    }
  ],
  announcementTable: [
    {
      id: 'select',
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && 'indeterminate')}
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
      accessorKey: 'title',
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className="p-0 pb-2 text-left text-lg font-bold text-[#1b1b1b] hover:bg-white"
        >
          Title
          <ArrowUpDown className="ml-3 h-4 w-4 text-[#696969]" />
        </Button>
      ),
      cell: ({ row }) => <div className="lowercase">{row.getValue('title')}</div>,
    },
    {
      accessorKey: 'requirements',
      header: () => (
        <Button
          variant="ghost"
          className="p-0 pb-2 text-left text-lg font-bold text-[#1b1b1b] hover:bg-white"
        >
          Requirements
        </Button>
      ),
      cell: ({ row }) => {
        const requirements = row.getValue('requirements');
        return <div className="capitalize">{requirements || 'N/A'}</div>;
      },
    },
    {
      accessorKey: 'description',
      header: () => (
        <Button
          variant="ghost"
          className="p-0 pb-2 text-left text-lg font-bold text-[#1b1b1b] hover:bg-white"
        >
          Requirement Description
        </Button>
      ),
      cell: ({ row }) => <div>{row.getValue('description')}</div>,
    },
    {
      accessorKey: 'date',
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className="p-0 pb-2 text-lg font-bold text-[#1b1b1b] hover:bg-white"
        >
          Added On
          <ArrowUpDown className="ml-3 h-4 w-4 text-[#696969]" />
        </Button>
      ),
      cell: ({ row }) => (
        <div className="ml-6 h-8 pt-3 text-left">{row.getValue('date')}</div>
      ),
      sortingFn: (rowA, rowB, columnId) => {
        const [dayA, monthA] = rowA.getValue(columnId).split('/').map(Number);
        const [dayB, monthB] = rowB.getValue(columnId).split('/').map(Number);
        const dateA = new Date(2024, monthA - 1, dayA);
        const dateB = new Date(2024, monthB - 1, dayB);
        return dateA.getTime() - dateB.getTime();
      },
    }
  ]
};

// Filter items based on table type
const FILTER_ITEMS = {
  activityTable: [
    { label: 'All', value: '0' },
    { label: 'Assigned by you', value: '2' },
    { label: 'Assigned to you', value: '1' },
  ],
  announcementTable: [
    { label: 'All', value: '0' },
    { label: 'Assign by you', value: '1' },
  ]
};

// Search field options based on table type
const SEARCH_FIELDS = {
  activityTable: [
    { label: 'Title', value: 'title' },
    { label: 'Description', value: 'description' },
    { label: 'Date', value: 'date' },
  ],
  announcementTable: [
    { label: 'Title', value: 'title' },
    { label: 'Description', value: 'description' },
  ]
};

export default function GenericTable({
  data = [],
  setRefresh,
  setPageIndex,
  pageIndex,
  setFilterStatus,
  filterStatus,
  searchParam,
  searchField,
  setSearchField,
  setSearchParam,
  pagination,
  tableType,
  onRowsChange,
  rowsPerPage = 10,
  onDateChange,
  startDate = '',
  endDate = '',
}) {
  const dispatch = useDispatch();
  const [sorting, setSorting] = useState([]);
  const [columnFilters, setColumnFilters] = useState([]);
  const [columnVisibility, setColumnVisibility] = useState({});
  const [rowSelection, setRowSelection] = useState({});
  const [toDeleteItems, setToDeleteItems] = useState([]);
  const [localStartDate, setLocalStartDate] = useState(startDate);
  const [localEndDate, setLocalEndDate] = useState(endDate);

  const [index, setIndex] = useState({
    start: 1,
    end: 2,
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  // Get the appropriate columns based on table type
  const columns = COLUMN_DEFINITIONS[tableType] || [];

  // Update pagination info
  useEffect(() => {
    const items = parseInt(pagination?.itemsPerPage || rowsPerPage);
    const currentTablePage = parseInt(pagination?.currentPage || 1);
    const total = parseInt(pagination?.paramTotalCount || 0);
    const startIndex = (currentTablePage - 1) * items + 1;
    const endIndex = Math.min(currentTablePage * items, total);
    setIndex({ start: startIndex, end: endIndex });
    setCurrentPage(currentTablePage);
    setTotalCount(total);
    setTotalPages(Math.ceil(total / items));
  }, [pagination, rowsPerPage]);

  // Update column visibility based on filter status
  useEffect(() => {
    const initialVisibility = {};
    columns.forEach(col => {
      if (col.accessorKey) {
        initialVisibility[col.accessorKey] = true;
      }
    });

    // Show select checkbox only for specific filter statuses
    if (tableType === 'activityTable') {
      initialVisibility.select = filterStatus == 2;
    } else {
      initialVisibility.select = filterStatus == 1;
    }
    setColumnVisibility(initialVisibility);
  }, [filterStatus, tableType, columns]);

  // Update delete items when row selection changes
  useEffect(() => {
    setToDeleteItems([]);
    const indexArray = Object.keys(rowSelection);
    if (indexArray.length > 0) {
      const selectedIds = indexArray.map(index => data[index].id);
      setToDeleteItems(selectedIds);
    }
  }, [rowSelection, data]);

  // Handle pagination
  const handlePrevious = () => {
    if (currentPage > 1) {
      setPageIndex(prevPage => prevPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setPageIndex(prevIndex => prevIndex + 1);
    }
  };

  // Handle row deletion
  const handleDelete = () => {
    dispatch(deleteActivity(toDeleteItems, setRefresh));
    setRowSelection({});
  };

  // Handle row count change
  const handleRowsChange = (e) => {
    onRowsChange && onRowsChange(Number(e.target.value));
  };

  // Handle date changes
  const handleStartDateChange = (e) => {
    const newStartDate = e.target.value;
    setLocalStartDate(newStartDate);
    onDateChange && onDateChange(newStartDate, localEndDate);
  };

  const handleEndDateChange = (e) => {
    const newEndDate = e.target.value;
    setLocalEndDate(newEndDate);
    onDateChange && onDateChange(localStartDate, newEndDate);
  };

  // Create the table instance
  const table = useReactTable({
    data,
    columns,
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
    initialState: { pagination: { pageSize: rowsPerPage } },
  });

  return (
    <div className="w-full h-full bg-white rounded-lg shadow-md">
      {/* Controls section */}
      <div className="p-2 md:p-4 border-b">
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-4">
          {/* Row count selector */}
          <div className="flex flex-wrap gap-2 items-center">
            <label className="font-medium text-sm">Rows:</label>
            <select
              className="border rounded px-2 py-1 text-sm"
              value={rowsPerPage}
              onChange={handleRowsChange}
            >
              {ROW_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          {/* Date range filters */}
          <div className="flex flex-wrap gap-2 items-center">
            <label className="font-medium text-sm">Start Date:</label>
            <input
              type="date"
              className="border rounded px-2 py-1 text-sm"
              value={localStartDate}
              onChange={handleStartDateChange}
            />
            <label className="font-medium text-sm ml-2">End Date:</label>
            <input
              type="date"
              className="border rounded px-2 py-1 text-sm"
              value={localEndDate}
              onChange={handleEndDateChange}
            />
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 py-4">
          {/* Filter selector */}
          <div className="w-full md:w-auto">
            <Select
              defaultValue="0"
              value={filterStatus.toString()}
              onValueChange={value => setFilterStatus(value)}
            >
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Select Filter" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {FILTER_ITEMS[tableType]?.map(item => (
                    <SelectItem key={item?.value} value={item?.value}>{item?.label}</SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          {/* Search field and input */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 w-full md:w-auto">
            <Select
              value={searchField}
              onValueChange={setSearchField}
            >
              <SelectTrigger className="w-full sm:w-[150px]">
                <SelectValue placeholder="Search by" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {SEARCH_FIELDS[tableType]?.map(field => (
                    <SelectItem key={field.value} value={field.value}>{field.label}</SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

            <Input
              placeholder={`Filter by ${searchField}...`}
              type={searchField === 'date' ? 'date' : 'text'}
              value={searchParam}
              onChange={event => setSearchParam(event.target.value.toString())}
              className="w-full sm:w-[200px]"
            />
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            {toDeleteItems.length > 0 && (
              <DeleteModal
                title={tableType === 'activityTable' ? 'activity' : 'announcement'}
                bodyText={'Are you sure you want to delete the selected items?'}
                onRemove={handleDelete}
              />
            )}
            <CustomModal setRefresh={setRefresh} tableType={tableType} />
          </div>
        </div>
      </div>

      {/* Table section */}
      <div className="rounded-md border overflow-x-auto">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map(row => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                >
                  {row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={table.getAllColumns().length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>


      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 p-4">
        <div className="text-sm text-muted-foreground">
          Showing <strong>{index?.start}</strong> - <strong>{index?.end}</strong> of{" "}
          <strong>{totalCount}</strong> entries
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrevious}
            disabled={currentPage === 1}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleNext}
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
