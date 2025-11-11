"use client";
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Search,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Loader2,
  Plus,
  Building2,
  User,
  Download,
  ChevronDown,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { CSVLink } from 'react-csv';
import { fetchAllIncubatedStartups } from '@/store/Action/incubationAction';
import { useRouter } from 'next/navigation';
import useDebounce from '@/customHook/debounceInput';
import { ManualRegistrationDialog } from '@/components/component/ManualRegistrationDialog';
import DateRangePicker from '@/components/ui/DateRangePicker';

const IncubatedStartupsTable = ({ schemeID }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { incubatedStartups, fetchStartupsLoading, pagination } = useSelector(
    state => state.IncubationReducer,
  );

  const [searchTerm, setSearchTerm, debounceSearchTerm] = useDebounce('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [dateRange, setDateRange] = useState({ startDate: '', endDate: '' });
  const [csvData, setCsvData] = useState([]);
  const [csvFileName, setCsvFileName] = useState('');
  const [isDialogOpen, setDialogOpen] = useState(false);

  const closeDialog = () => {
    setDialogOpen(false);
  };

  
  const itemsPerPageOptions = [5, 10, 25, 50, 100];

  
  useEffect(() => {
    dispatch(
      fetchAllIncubatedStartups(
        itemsPerPage,
        currentPage,
        debounceSearchTerm,
        schemeID,
        dateRange.startDate || dateRange.endDate ? dateRange : null,
      ),
    );
  }, [dispatch, currentPage, debounceSearchTerm, schemeID, itemsPerPage, dateRange]);


  const handleDateRangeChange = (newDateRange) => {
    setDateRange(newDateRange);
    setCurrentPage(1); 
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  
  const prepareCSVData = () => {
    if (!incubatedStartups || incubatedStartups.length === 0) {
      return [];
    }

    return incubatedStartups.map((startup, index) => ({
      'S.No': ((currentPage - 1) * itemsPerPage) + index + 1,
      'Startup Name': startup.startupName || 'N/A',
      'Founder ID': startup.founderId || 'N/A',
      'Startup ID': startup.id || 'N/A',
      'Logo URL': startup.startupLogo || 'N/A',
      'Scheme ID': schemeID || 'N/A',
      'Created Date': startup.createdAt ? new Date(startup.createdAt).toLocaleDateString() : 'N/A',
    }));
  };

 
  const handleCSVDownload = () => {
    const data = prepareCSVData();
    setCsvData(data);
    
  
    const now = new Date();
    const timestamp = now.toISOString().split('T')[0]; // YYYY-MM-DD format
    setCsvFileName(`incubated_startups_${timestamp}.csv`);
    
   
    setTimeout(() => {
      document.getElementById('csv-download-link').click();
    }, 100);
  };

 
  const csvHeaders = [
    { label: 'S.No', key: 'S.No' },
    { label: 'Startup Name', key: 'Startup Name' },
    { label: 'Founder ID', key: 'Founder ID' },
    { label: 'Startup ID', key: 'Startup ID' },
    { label: 'Logo URL', key: 'Logo URL' },
    { label: 'Scheme ID', key: 'Scheme ID' },
    { label: 'Created Date', key: 'Created Date' },
  ];

  return (
    <>
      <div className="space-y-4">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 md:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="bg-[#1E3A84]/10 p-2 rounded-lg">
                <Building2 className="w-6 h-6 text-[#1E3A84]" />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-semibold text-gray-800">
                  Incubated Startups
                </h2>
                <p className="text-sm text-gray-600 hidden sm:block">
                  Manage your portfolio companies
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
                <Input
                  placeholder="Search startups..."
                  value={searchTerm}
                  onChange={e => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full sm:w-64 border-gray-200 bg-gray-50 py-2 pl-10 pr-4 focus:bg-white focus:border-[#1E3A84] focus:ring-1 focus:ring-[#1E3A84]"
                />
              </div>

              <DateRangePicker
                onDateRangeChange={handleDateRangeChange}
                initialRange={dateRange}
                className="w-full sm:w-auto"
              />

              <Button
                onClick={() => setDialogOpen(true)}
                className="bg-[#1E3A84] hover:bg-[#1E3A8A] text-white px-4 py-2 rounded-lg font-medium"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Startup
              </Button>
            </div>
          </div>
        </div>

      
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Items per page selector */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Show:</span>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-gray-300 hover:bg-gray-50"
                  >
                    {itemsPerPage} rows
                    <ChevronDown className="h-4 w-4 ml-1" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {itemsPerPageOptions.map((option) => (
                    <DropdownMenuItem
                      key={option}
                      onClick={() => handleItemsPerPageChange(option)}
                      className={itemsPerPage === option ? 'bg-[#1E3A84]/10 text-[#1E3A84]' : ''}
                    >
                      {option} rows
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

          
            <div className="flex items-center space-x-2">
              <Button
                onClick={handleCSVDownload}
                disabled={!incubatedStartups || incubatedStartups.length === 0 || fetchStartupsLoading}
                variant="outline"
                size="sm"
                className="border-[#1E3A84] text-[#1E3A84] hover:bg-[#1E3A84]/10 hover:border-[#1E3A8A]"
              >
                <Download className="h-4 w-4 mr-2" />
                Download CSV
              </Button>
              
            
              <CSVLink
                id="csv-download-link"
                data={csvData}
                headers={csvHeaders}
                filename={csvFileName}
                className="hidden"
              />
            </div>
          </div>
        </div>

        {/* Table Card */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <div className="flex flex-col h-[600px]">
            {/* Desktop Table */}
            <div className="hidden md:block flex-1 overflow-hidden">
              <div className="overflow-x-auto">
                <div className="inline-block min-w-full align-middle">
                  <div className="overflow-hidden">
                    <Table className="min-w-full">
                      <TableHeader className="border-b bg-gray-50">
                        <TableRow>
                          <TableHead className="w-16 px-6 py-4 text-sm font-semibold text-gray-900">
                            S.No
                          </TableHead>
                          <TableHead className="w-20 px-6 py-4 text-sm font-semibold text-gray-900">
                            Logo
                          </TableHead>
                          <TableHead className="w-1/3 px-6 py-4 text-sm font-semibold text-gray-900">
                            Startup Name
                          </TableHead>
                          <TableHead className="w-1/3 px-6 py-4 text-sm font-semibold text-gray-900">
                            Founder
                          </TableHead>
                          <TableHead className="w-32 px-6 py-4 text-right text-sm font-semibold text-gray-900">
                            Actions
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                    </Table>
                  </div>

                  <div className="h-[400px] overflow-y-auto">
                    <Table className="min-w-full">
                      <TableBody className="bg-white">
                        {fetchStartupsLoading ? (
                          <TableRow>
                            <TableCell colSpan="5" className="h-32">
                              <div className="flex items-center justify-center">
                                <Loader2 className="h-8 w-8 animate-spin text-[#1E3A84]" />
                              </div>
                            </TableCell>
                          </TableRow>
                        ) : incubatedStartups?.length > 0 ? (
                          incubatedStartups.map((startup, index) => (
                            <TableRow
                              key={startup.id}
                              className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                            >
                              <TableCell className="w-16 px-6 py-4 text-sm text-gray-600">
                                {((currentPage - 1) * itemsPerPage) + index + 1}
                              </TableCell>
                              <TableCell className="w-20 px-6 py-4">
                                <div className="h-12 w-12 overflow-hidden rounded-lg border border-gray-200">
                                  <img
                                    src={startup.startupLogo}
                                    alt={`${startup.startupName} logo`}
                                    className="h-full w-full object-cover"
                                  />
                                </div>
                              </TableCell>
                              <TableCell className="w-1/3 px-6 py-4">
                                <span className="font-medium text-gray-900">
                                  {startup.startupName}
                                </span>
                              </TableCell>
                              <TableCell className="w-1/3 px-6 py-4">
                                <div className="flex items-center space-x-2 text-gray-700">
                                  <User className="w-4 h-4 text-gray-500" />
                                  <span>Founder #{startup.founderId}</span>
                                </div>
                              </TableCell>
                              <TableCell className="w-32 px-6 py-4 text-right">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="text-[#1E3A84] hover:bg-[#1E3A84]/10 hover:text-[#1E3A8A] font-medium"
                                  onClick={() => {
                                    router.push(`/admin/incubatedStartup/${startup.id}`);
                                  }}
                                >
                                  <ExternalLink className="h-4 w-4 mr-1" />
                                  View
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))
                        ) : (
                          <TableRow>
                            <TableCell colSpan="5" className="h-32 text-center text-gray-500">
                              <div className="flex flex-col items-center space-y-2">
                                <Building2 className="h-12 w-12 text-gray-300" />
                                <p>No startups found</p>
                              </div>
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Card Layout */}
            <div className="md:hidden flex-1 overflow-hidden">
              <div className="h-full overflow-y-auto p-4 space-y-4">
                {fetchStartupsLoading ? (
                  <div className="flex items-center justify-center h-32">
                    <Loader2 className="h-8 w-8 animate-spin text-[#1E3A84]" />
                  </div>
                ) : incubatedStartups?.length > 0 ? (
                  incubatedStartups.map((startup, index) => (
                    <div
                      key={startup.id}
                      className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0">
                          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                            #{((currentPage - 1) * itemsPerPage) + index + 1}
                          </span>
                        </div>
                        <div className="h-12 w-12 overflow-hidden rounded-lg border border-gray-200 flex-shrink-0">
                          <img
                            src={startup.startupLogo}
                            alt={`${startup.startupName} logo`}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-gray-900 truncate">
                            {startup.startupName}
                          </h3>
                          <div className="flex items-center space-x-1 text-sm text-gray-600 mt-1">
                            <User className="w-3 h-3" />
                            <span>Founder #{startup.founderId}</span>
                          </div>
                          <div className="mt-3">
                            <Button
                              size="sm"
                              className="w-full bg-[#1E3A84] hover:bg-[#1E3A8A] text-white"
                              onClick={() => {
                                router.push(`/admin/incubatedStartup/${startup.id}`);
                              }}
                            >
                              <ExternalLink className="h-3 w-3 mr-2" />
                              View Details
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <Building2 className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                    <p className="text-gray-500">No startups found</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Card>

        {/* Pagination */}
        {pagination && Math.ceil(pagination.totalItems / itemsPerPage) > 1 && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-sm text-gray-600 order-2 sm:order-1">
                <span className="hidden sm:inline">
                  Showing {((currentPage - 1) * itemsPerPage) + 1} to{' '}
                  {Math.min(currentPage * itemsPerPage, pagination.totalItems)} of{' '}
                  {pagination.totalItems} results
                </span>
                <span className="sm:hidden">
                  Page {currentPage} of {Math.ceil(pagination.totalItems / itemsPerPage)}
                </span>
              </div>

              <div className="flex items-center space-x-2 order-1 sm:order-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  className="border-gray-300 hover:bg-[#1E3A84]/10 hover:border-[#1E3A84] hover:text-[#1E3A84]"
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  <span className="hidden sm:inline">Previous</span>
                  <span className="sm:hidden">Prev</span>
                </Button>

                <span className="text-sm font-medium text-gray-600 px-2">
                  {currentPage} of {Math.ceil(pagination.totalItems / itemsPerPage)}
                </span>

                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage * itemsPerPage >= pagination.totalItems}
                  onClick={() => setCurrentPage(prev => prev + 1)}
                  className="border-gray-300 hover:bg-[#1E3A84]/10 hover:border-[#1E3A84] hover:text-[#1E3A84]"
                >
                  <span className="hidden sm:inline">Next</span>
                  <span className="sm:hidden">Next</span>
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      <ManualRegistrationDialog isOpen={isDialogOpen} closeModal={closeDialog} schemeID={schemeID} />
    </>
  );
};

export default IncubatedStartupsTable;