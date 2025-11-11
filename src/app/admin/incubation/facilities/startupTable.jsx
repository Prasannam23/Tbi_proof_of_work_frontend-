"use client";
import * as React from "react";
import { useState } from "react";
import { Trash2 } from 'lucide-react';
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
} from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import CustomSearchInput from "@/components/component/customeSearchInput";

// Define the columns
export const columns = [
    {
        accessorKey: "startupName",
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                className="text-left p-0 text-lg font-bold text-[#1b1b1b] hover:bg-white pb-2"
            >
                Startup Name
                <ArrowUpDown className="ml-3 h-4 w-4 text-[#696969]" />
            </Button>
        ),
        cell: ({ row }) => (
            <div className="capitalize text-xl py-3 whitespace-nowrap">
                {row.original.startup.startupName}
            </div>
        ),
    },
    {
        accessorKey: "resourceName",
        header: "Resource Name",
        cell: ({ row }) => (
            <div className="capitalize py-3 whitespace-nowrap">
                {row.original.resource.resourceName}
            </div>
        ),
    },
    {
        accessorKey: "requestedQuantity",
        header: "Requested Quantity",
        cell: ({ row }) => <div className="py-3">{row.original.requestedQuantity}</div>,
    },
    {
        accessorKey: "totalQuantity",
        header: "Total Quantity",
        cell: ({ row }) => <div className="py-3">{row.original.resource.totalQuantity}</div>,
    },
    {
        accessorKey: "action",
        header: "Action",
        cell: ({ row }) => (
            <div className="flex gap-2 py-3">
                <Link
                    href={`/admin/incubatedStartup/${row.original.startup.id}`}
                    className="text-white  bg-[#1E3A8A] px-4 py-2 rounded-md whitespace-nowrap"
                >
                    View
                </Link>
            </div>
        ),
    },
];




export function StartupFacilitiesTable({ data }) {
    const [sorting, setSorting] = useState([]);
    const [columnFilters, setColumnFilters] = useState([]);
    const [columnVisibility, setColumnVisibility] = useState({});

    const table = useReactTable({
        data: data || [],
        columns,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onColumnVisibilityChange: setColumnVisibility,
        state: {
            sorting,
            columnFilters,
            columnVisibility,

        },

        initialState: { pagination: { pageSize: 6 } },
    });

    return (
        <div className="w-full p-2 h-full m-0 mt-4 rounded-md border border-[#e5e5e5]">
            <div className="justify-start py-4 flex flex-col">
                <div className="text-2xl font-semibold mr-[6%] mb-2">Facilities Requested</div>
                <div className="flex flex-col w-full sm:flex-row sm:justify-start justify-between items-center">
                    <CustomSearchInput
                        placeholder="Filter startups..."
                        value={(table.getColumn("startupName")?.getFilterValue()) ?? ""}
                        handleChange={(event) => table.getColumn("startupName")?.setFilterValue(event.target.value)}
                        className={" w-[300px]"}
                    />

                </div>
            </div>
            <div className="rounded-lg border h-[450px] overflow-y-scroll custom-scrollbar">
                <Table className="rounded-xl">
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <TableHead key={header.id}>
                                        {header.isPlaceholder
                                            ? null
                                            : flexRender(header.column.columnDef.header, header.getContext())}
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={columns.length} className="h-24 text-center">
                                    No results.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            <div className="flex items-center justify-end space-x-2 py-4">
                <div className="flex-1 text-sm text-muted-foreground">
                    {table.getFilteredSelectedRowModel().rows.length} of {" "}
                    {table.getFilteredRowModel().rows.length} row(s) selected.
                </div>
                <div className="space-x-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                    >
                        Previous
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                    >
                        Next
                    </Button>
                </div>
            </div>
        </div>
    );
}
