'use client';
import * as React from 'react';
import { useState, useEffect } from 'react';
import CustomModal from '@/modals/CustomModal';
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { ArrowUpDown, ChevronDown } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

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
import DeleteModal from '@/modals/deleteModal';
import { useDispatch } from 'react-redux';
import { deleteActivity } from '@/store/Action/dashboardActions';

const tableRender = {
  activityTable: {
    selectItems: [
      { label: 'All', value: '0' },
      { label: 'Assigned by you', value: '2' },
      { label: 'Assigned to you', value: '1' },
    ],
    chooseFilterGroup: [
      { label: 'Title', value: 'title' },
      { label: 'Description', value: 'description' },
      { label: 'date', value: 'Date' },
    ],
  },
  announcementTable: {
    selectItems: [
      { label: 'All', value: '0' },
      { label: 'Assign by you', value: '1' },
    ],
    chooseFilterGroup: [
      { label: 'Title', value: 'title' },
      { label: 'Description', value: 'description' },
    ],
  },
};
const TaskColumns = [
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
    header: ({ column }) => (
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
    // Sorting function for dates in dd/mm format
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
    header: ({ column }) => (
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
    // Sorting function for dates in dd/mm format
    sortingFn: (rowA, rowB, columnId) => {
      const [dayA, monthA] = rowA.getValue(columnId).split('/').map(Number);
      const [dayB, monthB] = rowB.getValue(columnId).split('/').map(Number);
      const dateA = new Date(2024, monthA - 1, dayA);
      const dateB = new Date(2024, monthB - 1, dayB);
      return dateA.getTime() - dateB.getTime();
    },
  },
];
const AnnouncementColumns = [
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
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="p-0 pb-2 text-left text-lg font-bold text-[#1b1b1b] hover:bg-white"
      >
        Requirements
      </Button>
    ),
    cell: ({ row }) => {
      const requirements = row.getValue('requirements'); // Get the 'requirements' object
      return <div className="capitalize">{requirements || 'N/A'}</div>; // Render 'name' or fallback to 'N/A'
    },
  },

  {
    accessorKey: 'description',
    header: ({ column }) => (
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
    // Sorting function for dates in dd/mm format
    sortingFn: (rowA, rowB, columnId) => {
      const [dayA, monthA] = rowA.getValue(columnId).split('/').map(Number);
      const [dayB, monthB] = rowB.getValue(columnId).split('/').map(Number);
      const dateA = new Date(2024, monthA - 1, dayA);
      const dateB = new Date(2024, monthB - 1, dayB);
      return dateA.getTime() - dateB.getTime();
    },
  },
];

// DataTable component
export function ActivityTable({
  data = [],
  setRefresh,
  setPageIndex,
  pageIndex,
  setFilterStatus,
  filterStatus,
  setSearchParam,
  searchParam,
  searchField,
  setSearchField,
  tableType,
  pagination,
}) {
  const dispatch = useDispatch();
  const [sorting, setSorting] = useState([]);
  const [columnFilters, setColumnFilters] = useState([]);
  const [columnVisibility, setColumnVisibility] = useState({});
  const [rowSelection, setRowSelection] = useState({});
  const [toDeleteActivities, setToDeleteActivities] = useState([]);
  const [index, setIndex] = useState({
    start: 1,
    end: 2,
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    const items = parseInt(pagination?.itemsPerPage || 10);
    const currentTablePage = parseInt(pagination?.currentPage || 1);
    const total = parseInt(pagination?.paramTotalCount || 0);
    const startIndex = (currentTablePage - 1) * items + 1;
    const endIndex = Math.min(currentTablePage * items, total);
    setIndex({ start: startIndex, end: endIndex });
    setCurrentPage(currentTablePage);
    setTotalCount(total);
    setTotalPages(Math.ceil(total / items));
  }, [pagination]);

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

  function handleDelete() {
    dispatch(deleteActivity(toDeleteActivities, setRefresh));
    setRowSelection({});
  }

  useEffect(() => {
    const initialVisibility = {};
    const columns = tableType === 'activityTable' ? TaskColumns : AnnouncementColumns;
    columns.forEach(col => {
      if (col.accessorKey) {
        initialVisibility[col.accessorKey] = true; // Default to visible
      }
    });
    if (tableType === 'activityTable') {
      initialVisibility.select = filterStatus == 2;
    } else {
      initialVisibility.select = filterStatus == 1;
    }
    setColumnVisibility(initialVisibility);
  }, [filterStatus, tableType]);

  useEffect(() => {
    setToDeleteActivities([]);
    const indexArray = Object.keys(rowSelection);
    if (indexArray.length > 0) {
      indexArray.map(index => {
        setToDeleteActivities(prev => prev.concat(data[index].id));
      });
    }
  }, [rowSelection]);

  const table = useReactTable({
    data: data,
    columns: tableType === 'activityTable' ? TaskColumns : AnnouncementColumns,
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
    initialState: { pagination: { pageSize: 10 } },
  });

  return (
    <div className="w-full h-full p-2 md:p-4 bg-white rounded-lg shadow-md">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-4">
        <div className="w-full md:w-auto">
          <Select
            defaultValue="0"
            onValueChange={value => setFilterStatus(value)}
          >
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue placeholder="Select Filter" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {tableRender?.[tableType]?.selectItems?.map(table => (
                  <SelectItem key={table?.value} value={table?.value}>{table?.label}</SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
          <Input
            placeholder={`Filter by ${searchField}...`}
            type={searchField === 'date' ? 'date' : 'text'}
            value={searchParam}
            onChange={event => setSearchParam(event.target.value.toString())}
            className="w-full md:w-[300px]"
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          {toDeleteActivities.length > 0 && (
            <DeleteModal
              title={'activity'}
              bodyText={'Are you sure you want to delete the selected items?'}
              onRemove={handleDelete}
            />
          )}
          <CustomModal setRefresh={setRefresh} tableType={tableType} />
        </div>
      </div>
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
      <div className="flex items-center justify-between space-x-2 py-4">
        <div className="flex-1 text-sm text-muted-foreground">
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
