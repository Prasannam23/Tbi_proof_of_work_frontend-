'use client';
import TYPES from '../constant';
import { FETCH_REGISTRATION } from '../../../APiEndPoints/ApiEndPoints';
import toast from 'react-hot-toast';
import api from '../../../services/api';

export const fetchRegistration = ({
  currentPage,
  filterStatus,
  searchParam,
  schemeId,
  dateRange,
}) => {
  const itemsPerPage = 8;

  return async dispatch => {
    // Build search criteria
    const searchCriteria = {};

    // Add name search if provided
    if (searchParam) {
      searchCriteria.name = searchParam;
    }

    // Add date range filters if provided
    if (dateRange?.startDate) {
      searchCriteria.createdAtStart = dateRange.startDate;
    }
    if (dateRange?.endDate) {
      searchCriteria.createdAtEnd = dateRange.endDate;
    }

    const params = {
      itemsPerPage,
      currentPage,
      orderBy: 'createdAt',
      orderDirection: 'des',
      paramTotalCount: true,
      filterStatus,
      searchColumnsAndValues:
        Object.keys(searchCriteria).length > 0
          ? JSON.stringify(searchCriteria)
          : null,
    };

    try {
      dispatch({
        type: TYPES.FETCH_REGISTRATION_LOADING,
        payload: '',
      });

      const response = await api.post(
        `${FETCH_REGISTRATION}`,
        {
          schemeId: parseInt(schemeId),
        },
        {
          params,
          withCredentials: true,
        },
      );

      const success = response?.data?.success || false;

      if (success) {
        const registrations = response?.data?.data?.registrations || [];
        const pagination = {
          ...response?.data?.data?.pagination,
        };
        dispatch({
          type: TYPES.FETCH_REGISTRATION_SUCCESS,
          payload: {
            registrations,
            pagination,
            filterStatus,
            schemeId,
          },
        });
      } else {
        dispatch({
          type: TYPES.FETCH_REGISTRATION_FAILURE,
          payload: response?.data?.message,
        });
        toast.error(
          response?.data?.message ||
            'Error occurred while fetching registrations',
        );
      }
    } catch (error) {
      dispatch({
        type: TYPES.FETCH_REGISTRATION_FAILURE,
        payload: error?.message,
      });
      toast.error(error?.message || 'Error occurred');
    }
  };
};
