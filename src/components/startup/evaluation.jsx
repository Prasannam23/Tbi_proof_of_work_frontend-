'use client';
import * as React from 'react';
import { useState } from 'react';
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  useReactTable
} from '@tanstack/react-table';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import {
  ArrowUpDown,
  Eye,
  CheckCircle,
  Clock
} from 'lucide-react';

export default function EvaluationTable({ data, changeTab }) {
  const [sorting, setSorting] = useState([]);
  const [columnFilters, setColumnFilters] = useState([]);

  const columns = [
    {
      accessorKey: "srNo",
      header: "No",
      cell: ({ row }) => <div className="text-muted-foreground">{row.index + 1}</div>,
      size: 50
    },
    {
      accessorKey: "evaluatorName",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="hover:bg-transparent p-0 text-left font-semibold"
        >
          Evaluator
          <ArrowUpDown className="ml-2 h-4 w-4 text-gray-500" />
        </Button>
      ),
      cell: ({ row }) => (
        <div className="font-medium">{row.original?.panelMemberName || "N/A"}</div>
      ),
    },
    {
      accessorKey: "evaluationDate",
      header: "Date",
      cell: ({ row }) => (
        <div className="text-muted-foreground">
          {row.original?.date
            ? new Date(row.original.date).toLocaleDateString()
            : "No Date"}
        </div>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.original?.status || "N/A";
        return (
          <div className="flex items-center">
            {status === "completed" ? (
              <CheckCircle className="mr-2 h-5 w-5 text-green-500" />
            ) : (
              <Clock className="mr-2 h-5 w-5 text-yellow-500" />
            )}
            <span className={`
              capitalize 
              ${status === "completed" ? "text-green-600" : "text-yellow-600"}
            `}>
              {status}
            </span>
          </div>
        );
      },
    },
    {
      accessorKey: "totalMarks",
      header: "Marks",
      cell: ({ row }) => (
        <div className="text-muted-foreground">
          {row.original?.totalScore || "N/A"}
        </div>
      ),
    },
    {
      accessorKey: "action",
      header: "Actions",
      cell: ({ row }) => (
        <Button
          onClick={() => changeTab(row.index + 1)}
          disabled={row.original?.status === "pending"}
          variant="outline"
          size="sm"
          className="flex items-center gap-2 hover:bg-blue-50"
        >
          <Eye className="h-4 w-4" />
          View
        </Button>
      ),
    }
  ];

  const table = useReactTable({
    data: data?.evaluationPanelMemberInstances || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    state: { sorting, columnFilters },
    initialState: {
      pagination: {
        pageSize: 100,
      },
    },
  });

  return (
    <div className="bg-white shadow-sm rounded-lg border">
      <div
        className="overflow-y-auto max-h-[400px] 
        
        custom-scrollbar"
      >
        <Table>
          <TableHeader className="bg-gray-50 sticky top-0 z-10">
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id} className="hover:bg-transparent">
                {headerGroup.headers.map(header => (
                  <TableHead
                    key={header.id}
                    className="text-xs text-gray-500 uppercase tracking-wider"
                  >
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
                  className="hover:bg-gray-50 transition-colors"
                >
                  {row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center text-muted-foreground"
                >
                  No evaluation records found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}