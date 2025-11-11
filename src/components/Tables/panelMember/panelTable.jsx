'use client';
import * as React from 'react';
import { useState } from 'react';
import { Trash2, Plus, UserRoundPlus, ArrowUpDown, Search } from 'lucide-react';
import Addactivity from '@/modals/CustomModal';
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
import DeleteModal from '@/modals/deleteModal';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { useEffect } from 'react';

import { useDispatch } from 'react-redux';
import {
    addPanelMember,
    removePanelMember,
} from '@/store/Action/panelMemberAction';
import { HoverEffetcButton } from '@/components/buttons/hoverButton';
import CustomSearchInput from '@/components/component/customeSearchInput';

export function PanelTable({
    data = [],
    setRefresh,
    schemeId,
    setPageIndex,
    pageIndex,
    pagination,
    filterStatus,
    searchParam,
    setSearchParam,
}) {
    const dispatch = useDispatch();
    const [sorting, setSorting] = useState([]);
    const [columnFilters, setColumnFilters] = useState([]);
    const [columnVisibility, setColumnVisibility] = useState({});
    const [rowSelection, setRowSelection] = useState({});
    const [selectedData, setselectedData] = useState([]);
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

    function handle(data) {
        if (filterStatus == 1) {
            dispatch(
                addPanelMember({
                    schemeId,
                    toAddPanelMembers: data,
                    setRefresh: setRefresh,
                }),
            );
        } else {
            dispatch(
                removePanelMember({
                    schemeId,
                    toRemovePanelMembers: data,
                    setRefresh: setRefresh,
                }),
            );
        }
        setRowSelection({});
    }

    const columns = [
        {
            id: 'select',
            header: ({ table }) => (
                <div className="flex justify-center">
                    <Checkbox
                        checked={
                            table.getIsAllPageRowsSelected() ||
                            (table.getIsSomePageRowsSelected() && 'indeterminate')
                        }
                        onCheckedChange={value => table.toggleAllPageRowsSelected(!!value)}
                        aria-label="Select all"
                        className="rounded border-gray-300 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                    />
                </div>
            ),
            cell: ({ row }) => (
                <div className="flex justify-center">
                    <Checkbox
                        checked={row.getIsSelected()}
                        onCheckedChange={value => row.toggleSelected(!!value)}
                        aria-label="Select row"
                        className="rounded border-gray-300 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                    />
                </div>
            ),
            enableSorting: false,
            enableHiding: false,
            size: 50,
        },
        {
            accessorKey: 'name',
            header: ({ column }) => (
                <div className="flex items-center gap-2 group cursor-pointer" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
                    <span className="font-semibold text-gray-900">Name</span>
                    <ArrowUpDown className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                </div>
            ),
            cell: ({ row }) => (
                <div className="font-medium text-gray-900">
                    {row?.getValue('name') || 'N/A'}
                </div>
            ),
        },
        {
            accessorKey: 'memberType',
            header: () => <div className="font-semibold text-gray-900">Role</div>,
            cell: ({ row }) => {
                const role = row.getValue('memberType');
                return (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {role || 'N/A'}
                    </span>
                );
            },
        },
        {
            accessorKey: 'status',
            header: () => <div className="font-semibold text-gray-900">Status</div>,
            cell: ({ row }) => {
                const status = row.getValue('status');
                const statusStyles = {
                    'Active': 'bg-green-100 text-green-800',
                    'Inactive': 'bg-red-100 text-red-800',
                    'Pending': 'bg-yellow-100 text-yellow-800'
                };
                const dotStyles = {
                    'Active': 'bg-green-500',
                    'Inactive': 'bg-red-500',
                    'Pending': 'bg-yellow-500'
                };

                return (
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyles[status] || 'bg-gray-100 text-gray-800'}`}>
                        <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${dotStyles[status] || 'bg-gray-500'}`}></span>
                        {status || 'N/A'}
                    </span>
                );
            },
        },
        {
            accessorKey: 'Action',
            header: () => <div className="font-semibold text-gray-900 text-center">Action</div>,
            cell: ({ row }) => (
                <div className="flex justify-center">
                    <Button
                        variant={filterStatus == 0 ? "destructive" : "default"}
                        size="sm"
                        onClick={() => handle([row.original.id])}
                        className="h-8 px-3 text-xs font-medium"
                    >
                        {filterStatus == 0 ? (
                            <>
                                <Trash2 className="w-3 h-3 mr-1" />
                                Remove
                            </>
                        ) : (
                            <>
                                <UserRoundPlus className="w-3 h-3 mr-1" />
                                Assign
                            </>
                        )}
                    </Button>
                </div>
            ),
            size: 120,
        },
    ];

    useEffect(() => {
        setselectedData([]);
        const indexArray = Object.keys(rowSelection);

        if (indexArray.length > 0) {
            indexArray.map(index => {
                setselectedData(prev => prev.concat(data[index].id));
            });
        }
    }, [rowSelection]);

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
        initialState: { pagination: { pageSize: 8 } },
    });

    return (
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm">

            <div className="p-6 border-b border-gray-200">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">

                    <div className="relative max-w-sm">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        <CustomSearchInput
                            placeholder="Search by name..."
                            value={searchParam}
                            handleChange={(event) => setSearchParam(event.target.value.toString())}
                            className="pl-10 pr-4 h-10 w-full border-gray-300 rounded-md focus:border-blue-500 focus:ring-blue-500"
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3">
                        {selectedData.length > 0 && (
                            <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-md border border-blue-200">
                                <span className="text-sm font-medium">
                                    {selectedData.length} selected
                                </span>
                            </div>
                        )}

                        {selectedData.length > 0 && (
                            <DeleteModal
                                title={filterStatus == 0 ? 'Remove Members' : 'Assign Members'}
                                bodyText={
                                    filterStatus == 0
                                        ? `Are you sure you want to remove ${selectedData.length} selected member(s)?`
                                        : `Are you sure you want to assign ${selectedData.length} selected member(s)?`
                                }
                                onRemove={() => handle(selectedData)}
                                buttonComponent={
                                    <Button
                                        variant={filterStatus == 0 ? "destructive" : "default"}
                                        size="sm"
                                        className="h-9 px-4 font-medium"
                                    >
                                        {filterStatus == 0 ? (
                                            <>
                                                <Trash2 className="w-4 h-4 mr-2" />
                                                Remove Selected
                                            </>
                                        ) : (
                                            <>
                                                <UserRoundPlus className="w-4 h-4 mr-2" />
                                                Assign Selected
                                            </>
                                        )}
                                    </Button>
                                }
                                buttonText={filterStatus == 0 ? 'Remove' : 'Assign'}
                            />
                        )}
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-hidden">
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            {table.getHeaderGroups().map(headerGroup => (
                                <TableRow key={headerGroup.id} className="border-b border-gray-200 bg-gray-50">
                                    {headerGroup.headers.map(header => (
                                        <TableHead key={header.id} className="h-12 px-6 text-left font-semibold text-gray-900 bg-gray-50">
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
                                table.getRowModel().rows.map((row, index) => (
                                    <TableRow
                                        key={row.id}
                                        data-state={row.getIsSelected() && 'selected'}
                                        className={`border-b border-gray-100 hover:bg-gray-50 ${row.getIsSelected() ? 'bg-blue-50' : ''
                                            }`}
                                    >
                                        {row.getVisibleCells().map(cell => (
                                            <TableCell key={cell.id} className="px-6 py-4 text-gray-900">
                                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={columns.length} className="h-32 text-center">
                                        <div className="flex flex-col items-center gap-2">
                                            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                                                <UserRoundPlus className="w-6 h-6 text-gray-400" />
                                            </div>
                                            <div className="text-center">
                                                <p className="text-gray-600 font-medium">No panel members found</p>
                                                <p className="text-gray-400 text-sm">Try adjusting your search criteria</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    {/* Info */}
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>
                            Showing <span className="font-medium text-gray-900">{index?.start}</span> to{' '}
                            <span className="font-medium text-gray-900">{index?.end}</span> of{' '}
                            <span className="font-medium text-gray-900">{totalCount}</span> results
                        </span>
                        <span className="hidden sm:block">•</span>
                        <span>
                            Page <span className="font-medium text-gray-900">{currentPage}</span> of{' '}
                            <span className="font-medium text-gray-900">{totalPages || 1}</span>
                        </span>
                    </div>

                    {/* Pagination */}
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handlePrevious}
                            disabled={currentPage === 1}
                            className="h-8 px-3"
                        >
                            Previous
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleNext}
                            disabled={currentPage === totalPages}
                            className="h-8 px-3"
                        >
                            Next
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}