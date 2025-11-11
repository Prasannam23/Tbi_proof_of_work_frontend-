import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';

/**
 * Date Range Picker Component
 * @param {Object} props - Component props
 * @param {Function} props.onDateRangeChange - Callback when date range changes
 * @param {Object} props.initialRange - Initial date range {startDate, endDate}
 * @param {string} props.className - Additional CSS classes
 */
const DateRangePicker = ({
    onDateRangeChange,
    initialRange = { startDate: '', endDate: '' },
    className = '',
    placeholder = 'Select date range'
}) => {
    const [dateRange, setDateRange] = useState(initialRange);
    const [isOpen, setIsOpen] = useState(false);

    const handleStartDateChange = (e) => {
        const newRange = { ...dateRange, startDate: e.target.value };
        setDateRange(newRange);
        onDateRangeChange(newRange);
    };

    const handleEndDateChange = (e) => {
        const newRange = { ...dateRange, endDate: e.target.value };
        setDateRange(newRange);
        onDateRangeChange(newRange);
    };

    const clearDates = () => {
        const emptyRange = { startDate: '', endDate: '' };
        setDateRange(emptyRange);
        onDateRangeChange(emptyRange);
        setIsOpen(false);
    };

    const formatDateRange = () => {
        if (!dateRange.startDate && !dateRange.endDate) {
            return placeholder;
        }
        if (dateRange.startDate && dateRange.endDate) {
            return `${dateRange.startDate} to ${dateRange.endDate}`;
        }
        if (dateRange.startDate) {
            return `From ${dateRange.startDate}`;
        }
        if (dateRange.endDate) {
            return `Until ${dateRange.endDate}`;
        }
    };

    return (
        <Popover open={isOpen} onOpenChange={setIsOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    className={`justify-start text-left font-normal border-gray-200 bg-gray-50 hover:bg-white hover:border-[#1E3A84] ${className}`}
                >
                    <Calendar className="mr-2 h-4 w-4 text-gray-400" />
                    <span className={dateRange.startDate || dateRange.endDate ? "text-gray-900" : "text-gray-500"}>
                        {formatDateRange()}
                    </span>
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-4" align="start">
                <div className="space-y-4">
                    <h4 className="font-medium text-sm text-gray-900">Select Date Range</h4>

                    <div className="grid grid-cols-1 gap-3">
                        <div>
                            <label className="text-xs text-gray-500 mb-1 block">Start Date</label>
                            <Input
                                type="date"
                                value={dateRange.startDate}
                                onChange={handleStartDateChange}
                                max={dateRange.endDate || undefined}
                                className="w-full border-gray-200 focus:border-[#1E3A84] focus:ring-1 focus:ring-[#1E3A84]"
                            />
                        </div>

                        <div>
                            <label className="text-xs text-gray-500 mb-1 block">End Date</label>
                            <Input
                                type="date"
                                value={dateRange.endDate}
                                onChange={handleEndDateChange}
                                min={dateRange.startDate || undefined}
                                className="w-full border-gray-200 focus:border-[#1E3A84] focus:ring-1 focus:ring-[#1E3A84]"
                            />
                        </div>
                    </div>

                    <div className="flex justify-between pt-2 border-t">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={clearDates}
                            className="text-gray-600 border-gray-200 hover:bg-gray-50"
                        >
                            Clear
                        </Button>
                        <Button
                            size="sm"
                            onClick={() => setIsOpen(false)}
                            className="bg-[#1E3A84] hover:bg-[#1E3A8A] text-white"
                        >
                            Apply
                        </Button>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    );
};

export default DateRangePicker;
