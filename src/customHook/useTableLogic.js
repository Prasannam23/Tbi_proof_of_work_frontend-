import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import useDebounce from './debounceInput';

/**
 * Custom hook for simplified table logic with pagination, search, and date filtering
 * @param {Object} config - Configuration object
 * @param {Function} config.fetchAction - Redux action to fetch data
 * @param {any} config.schemeID - ID to filter by
 * @param {number} config.defaultItemsPerPage - Default items per page
 * @returns {Object} Table state and handlers
 */
const useTableLogic = ({ 
  fetchAction, 
  schemeID, 
  defaultItemsPerPage = 5 
}) => {
  const dispatch = useDispatch();
  
  // Table state
  const [searchTerm, setSearchTerm, debounceSearchTerm] = useDebounce('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(defaultItemsPerPage);
  const [dateRange, setDateRange] = useState({ startDate: '', endDate: '' });
  
  // Items per page options
  const itemsPerPageOptions = [5, 10, 25, 50, 100];

  // Fetch data when dependencies change
  useEffect(() => {
    if (fetchAction && schemeID) {
      dispatch(
        fetchAction(
          itemsPerPage,
          currentPage,
          debounceSearchTerm,
          schemeID,
          dateRange.startDate || dateRange.endDate ? dateRange : null,
        ),
      );
    }
  }, [dispatch, currentPage, debounceSearchTerm, schemeID, itemsPerPage, dateRange, fetchAction]);

  // Handlers
  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setCurrentPage(1); // Reset to first page when searching
  };

  const handleDateRangeChange = (newDateRange) => {
    setDateRange(newDateRange);
    setCurrentPage(1); // Reset to first page when date range changes
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1); // Reset to first page when changing items per page
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const goToNextPage = () => {
    setCurrentPage(prev => prev + 1);
  };

  const goToPrevPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
  };

  const resetFilters = () => {
    setSearchTerm('');
    setDateRange({ startDate: '', endDate: '' });
    setCurrentPage(1);
  };

  return {
    // State
    searchTerm,
    currentPage,
    itemsPerPage,
    dateRange,
    itemsPerPageOptions,
    
    // Handlers
    handleSearchChange,
    handleDateRangeChange,
    handleItemsPerPageChange,
    handlePageChange,
    goToNextPage,
    goToPrevPage,
    resetFilters,
    
    // Setters (for direct access if needed)
    setSearchTerm,
    setCurrentPage,
    setItemsPerPage,
    setDateRange,
  };
};

export default useTableLogic;
