import React, { useState } from 'react';
import { Button } from '@/components/ui/button';

const ROW_OPTIONS = [10, 25, 50, 75, 100];

export default function ModularTable({
    data,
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
    rowsPerPage,
    onDateChange,
    startDate,
    endDate,
    ...rest
}) {
    const [localStartDate, setLocalStartDate] = useState(startDate || '');
    const [localEndDate, setLocalEndDate] = useState(endDate || '');

    const handleRowsChange = (e) => {
        onRowsChange && onRowsChange(Number(e.target.value));
    };

    const handleStartDateChange = (e) => {
        setLocalStartDate(e.target.value);
        onDateChange && onDateChange(e.target.value, localEndDate);
    };

    const handleEndDateChange = (e) => {
        setLocalEndDate(e.target.value);
        onDateChange && onDateChange(localStartDate, e.target.value);
    };

    return (
        <div className="w-full flex flex-col gap-2 md:flex-row md:items-center md:justify-between mb-2 flex-wrap">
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
                <label className="font-medium text-sm ml-4">Start Date:</label>
                <input
                    type="date"
                    className="border rounded px-2 py-1 text-sm"
                    value={localStartDate}
                    onChange={handleStartDateChange}
                />
                <label className="font-medium text-sm ml-4">End Date:</label>
                <input
                    type="date"
                    className="border rounded px-2 py-1 text-sm"
                    value={localEndDate}
                    onChange={handleEndDateChange}
                />
            </div>
            <div className="w-full">

                {rest.children}
            </div>
        </div>
    );
}
