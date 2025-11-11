'use client';
import * as React from 'react';
import { useState } from 'react';
import { Plus } from 'lucide-react';
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { ArrowUpDown } from 'lucide-react';

import { Button } from '@/components/ui/button';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

import { DocumentViewer } from '../component/DocumentViewer';

export default function filetable({ files }) {
  const [opendelete, setopendelete] = useState(false);
  const [selectButton, setSelectButton] = useState(1);
  const [sorting, setSorting] = useState([]);
  const [columnFilters, setColumnFilters] = useState([]);
  const [columnVisibility, setColumnVisibility] = useState({});
  const [rowSelection, setRowSelection] = useState({});

  const [isOpen, setIsOpen] = useState();
  const [currentDocumentURL, setCurrentDocumentURL] = useState('');
  const [currentDocumentTitle, setCurrentDocumentTitle] = useState('');

  const closeModal = () => {
    setIsOpen(false);
  };

  const columns = [
    {
      accessorKey: 'fileName',
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className="p-0 pb-2 text-left text-lg font-semibold text-gray-800 transition-colors duration-200 hover:bg-gray-100"
        >
          File Name
          <ArrowUpDown className="ml-2 h-4 w-4 text-gray-500" />
        </Button>
      ),
      cell: ({ row }) => (
        <div className="capitalize text-gray-600">
          {row.getValue('fileName') || 'filename'}
        </div>
      ),
    },

    {
      accessorKey: 'fileLink',
      header: ({ column }) => (
        <Button
          variant="ghost"
          className="p-0 pb-2 text-left text-lg font-semibold text-gray-800 transition-colors duration-200 hover:bg-gray-100"
        >
          View File
        </Button>
      ),
      cell: ({ row }) => (
        <Button
          variant="ghost"
          onClick={e => {
            setCurrentDocumentTitle(row.getValue('fileName'));
            setCurrentDocumentURL(row.getValue('fileLink') || '');

            // Open the dialog
            setIsOpen(true);
          }}
          rel="noopener noreferrer"
          className="bg-gray-600 text-white transition-colors hover:bg-gray-800 hover:text-white"
        >
          View File
        </Button>
      ),
    },

    {
      accessorKey: 'overView',
      header: ({ column }) => (
        <Button
          variant="ghost"
          className="p-0 pb-2 text-left text-lg font-semibold text-gray-800 transition-colors duration-200 hover:bg-gray-100"
        >
          Download File
        </Button>
      ),
      cell: ({ row }) => (
        <a
          href={row?.original?.fileLink}
          target="__blank"
          className="text-blue-600 underline"
        >
          Download File
        </a>
      ),
    },
  ];

  const table = useReactTable({
    data: files || [],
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
  });

  return (
    <>
      <div className="my-auto">
        <div className="custom-scrollbar mx-auto mt-6 h-full w-[830px] overflow-y-scroll rounded-lg border max-sm:w-[250px] sm:max-md:w-[400px] md:max-xl:w-[500px]">
          <Table className="max-xl:w-[100px]">
            <TableHeader>
              {table.getHeaderGroups().map(headerGroup => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map(header => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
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
                      <TableCell
                        key={cell.id}
                        className={
                          cell.column.id === 'action' ? 'text-right' : ''
                        }
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="h-24 text-center"
                  >
                    No results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <DocumentViewer
        title={currentDocumentTitle}
        documentUrl={currentDocumentURL}
        isOpen={isOpen}
        closeModal={closeModal}
      />
    </>
  );
}
