import TYPES from '../constant';
import toast from 'react-hot-toast';
import { fetchOfficeSpaces } from './FacilityAction';
import api from '../../../services/api';

export const fetchResourceRequests = () => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.FETCH_RESOURCE_REQUESTS_LOADING });

      const response = await api.get(`/incubation/fetchResourceRequests`, {
        withCredentials: true,
      });

      if (response?.data?.success) {
        dispatch({
          type: TYPES.FETCH_RESOURCE_REQUESTS_SUCCESS,
          payload: response?.data?.data,
        });
      } else {
        dispatch({
          type: TYPES.FETCH_RESOURCE_REQUESTS_FAILURE,
          payload: response?.data?.message,
        });
        toast.error(
          response?.data?.message || 'Failed to fetch resource requests',
        );
      }
    } catch (error) {
      dispatch({
        type: TYPES.FETCH_RESOURCE_REQUESTS_FAILURE,
        payload: error?.response?.data?.message,
      });
      toast.error(
        error?.response?.data?.message ||
          'Error occurred while fetching resource requests',
      );
    }
  };
};

export const fetchIncubatedStartups = id => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.FETCH_INCUBATED_STARTUP_LOADING });

      const response = await api.get(`/program/fetchStartupDetails/${id}`, {
        withCredentials: true,
      });

      if (response?.data?.success) {
        dispatch({
          type: TYPES.FETCH_INCUBATED_STARTUP_SUCCESS,
          payload: response?.data?.data,
        });
      } else {
        dispatch({
          type: TYPES.FETCH_INCUBATED_STARTUP_FAILURE,
          payload: response?.data?.message,
        });
        toast.error(
          response?.data?.message || 'Failed to fetch incubated startups',
        );
      }
    } catch (error) {
      dispatch({
        type: TYPES.FETCH_INCUBATED_STARTUP_FAILURE,
        payload: error?.response?.data?.message,
      });
      toast.error(
        error?.response?.data?.message ||
          'Error occurred while fetching incubated startups',
      );
    }
  };
};
export const approveResource = (requestId, approvedQuantity, startupId) => {
  return async dispatch => {
    const toastId = toast.loading('Approving resource...');
    try {
      dispatch({ type: TYPES.APPROVE_RESOURCE_LOADING });

      const response = await api.post(
        `/incubation/approveResource`,
        { requestId, approvedQuantity },
        {
          withCredentials: true,
        },
      );

      if (response?.data?.success) {
        dispatch({
          type: TYPES.APPROVE_RESOURCE_SUCCESS,
          payload: response?.data?.data,
        });
        toast.success('Resource approved successfully!', { id: toastId });
        dispatch(fetchIncubatedStartups(startupId));
      } else {
        dispatch({
          type: TYPES.APPROVE_RESOURCE_FAILURE,
          payload: response?.data?.message,
        });
        toast.error(response?.data?.message || 'Approval failed', {
          id: toastId,
        });
      }
    } catch (error) {
      dispatch({
        type: TYPES.APPROVE_RESOURCE_FAILURE,
        payload: error?.response?.data?.message,
      });
      toast.error(
        error?.response?.data?.message ||
          'Error occurred while approving resource',
        { id: toastId },
      );
    }
  };
};

export const rejectResourceRequest = (requestId, startupId) => {
  return async dispatch => {
    const toastId = toast.loading('Rejecting resource request...');
    try {
      dispatch({ type: TYPES.REJECT_RESOURCE_REQUEST_LOADING });

      const response = await api.post(
        `/incubation/rejectResourceRequest`,
        { requestId },
        {
          withCredentials: true,
        },
      );

      if (response?.data?.success) {
        dispatch({
          type: TYPES.REJECT_RESOURCE_REQUEST_SUCCESS,
          payload: response?.data?.data,
        });
        toast.success('Resource request rejected successfully!', {
          id: toastId,
        });
        dispatch(fetchIncubatedStartups(startupId));
      } else {
        dispatch({
          type: TYPES.REJECT_RESOURCE_REQUEST_FAILURE,
          payload: response?.data?.message,
        });
        toast.error(
          response?.data?.message || 'Failed to reject resource request',
          { id: toastId },
        );
      }
    } catch (error) {
      dispatch({
        type: TYPES.REJECT_RESOURCE_REQUEST_FAILURE,
        payload: error?.response?.data?.message,
      });
      toast.error(
        error?.response?.data?.message ||
          'Error occurred while rejecting resource request',
        { id: toastId },
      );
    }
  };
};

export const fetchUnallocatedStartups = () => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.FETCH_UNALLOCATED_STARTUPS_LOADING });

      const response = await api.get(`/incubation/fetchUnAllocatedStartups`, {
        withCredentials: true,
      });

      if (response?.data?.success) {
        dispatch({
          type: TYPES.FETCH_UNALLOCATED_STARTUPS_SUCCESS,
          payload: response?.data?.data,
        });
      } else {
        dispatch({
          type: TYPES.FETCH_UNALLOCATED_STARTUPS_FAILURE,
          payload: response?.data?.message,
        });
        toast.error(
          response?.data?.message || 'Failed to fetch unallocated startups',
        );
      }
    } catch (error) {
      dispatch({
        type: TYPES.FETCH_UNALLOCATED_STARTUPS_FAILURE,
        payload: error?.response?.data?.message,
      });
      toast.error(
        error?.response?.data?.message ||
          'Error occurred while fetching unallocated startups',
      );
    }
  };
};

export const fetchUnAllocatedOfficeSpaces = () => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.FETCH_UNALLOCATED_OFFICE_SPACES_LOADING });

      const response = await api.get(
        `/incubation/fetchUnAllocatedOfficeSpaces`,
        {
          withCredentials: true,
        },
      );

      if (response?.data?.success) {
        dispatch({
          type: TYPES.FETCH_UNALLOCATED_OFFICE_SPACES_SUCCESS,
          payload: response?.data?.data,
        });
      } else {
        dispatch({
          type: TYPES.FETCH_UNALLOCATED_OFFICE_SPACES_FAILURE,
          payload: response?.data?.message,
        });
        toast.error(
          response?.data?.message ||
            'Failed to fetch unallocated office spaces',
        );
      }
    } catch (error) {
      dispatch({
        type: TYPES.FETCH_UNALLOCATED_OFFICE_SPACES_FAILURE,
        payload: error?.response?.data?.message,
      });
      toast.error(
        error?.response?.data?.message ||
          'Error occurred while fetching unallocated office spaces',
      );
    }
  };
};
export const allocateOfficeSpace = (officeSpaceId, startupId) => {
  return async dispatch => {
    const toastId = toast.loading('Allocating office space...');

    try {
      dispatch({ type: TYPES.ALLOCATE_OFFICE_SPACE_LOADING });

      const response = await api.post(
        `/incubation/allocateOfficeSpace`,
        { officeSpaceId, startupId },
        {
          withCredentials: true,
        },
      );

      if (response?.data?.success) {
        dispatch({
          type: TYPES.ALLOCATE_OFFICE_SPACE_SUCCESS,
          payload: response?.data?.data,
        });
        toast.success('Office space allocated successfully!', { id: toastId });
        dispatch(fetchOfficeSpaces());
        dispatch(fetchUnallocatedStartups());
      } else {
        dispatch({
          type: TYPES.ALLOCATE_OFFICE_SPACE_FAILURE,
          payload: response?.data?.message,
        });
        toast.error(response?.data?.message || 'Allocation failed', {
          id: toastId,
        });
      }
    } catch (error) {
      dispatch({
        type: TYPES.ALLOCATE_OFFICE_SPACE_FAILURE,
        payload: error?.response?.data?.message,
      });
      toast.error(
        error?.response?.data?.message ||
          'Error occurred while allocating office space',
        { id: toastId },
      );
    }
  };
};

export const deallocateOfficeSpace = officeSpaceId => {
  return async dispatch => {
    const toastId = toast.loading('Deallocating office space...');

    try {
      dispatch({ type: TYPES.DEALLOCATE_OFFICE_SPACE_LOADING });

      const response = await api.get(
        `/incubation/deAllocateOfficeSpace/${officeSpaceId}`,
        {
          withCredentials: true,
        },
      );

      if (response?.data?.success) {
        dispatch({
          type: TYPES.DEALLOCATE_OFFICE_SPACE_SUCCESS,
          payload: response?.data?.data,
        });
        toast.success('Office space deallocated successfully!', {
          id: toastId,
        });
        dispatch(fetchUnallocatedStartups());
        dispatch(fetchOfficeSpaces());
      } else {
        dispatch({
          type: TYPES.DEALLOCATE_OFFICE_SPACE_FAILURE,
          payload: response?.data?.message,
        });
        toast.error(response?.data?.message || 'Deallocation failed', {
          id: toastId,
        });
      }
    } catch (error) {
      dispatch({
        type: TYPES.DEALLOCATE_OFFICE_SPACE_FAILURE,
        payload: error?.response?.data?.message,
      });
      toast.error(
        error?.response?.data?.message ||
          'Error occurred while deallocating office space',
        { id: toastId },
      );
    }
  };
};
export const fetchAllIncubatedStartups = (
  itemsPerPage,
  currentPage,
  searchValue = '',
  schemeID,
  dateRange = null,
) => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.FETCH_INCUBATED_STARTUPS });

      // Build search criteria
      const searchCriteria = {
        startupName: searchValue,
      };

      // Add date range filters if provided
      if (dateRange?.startDate) {
        searchCriteria.createdAtStart = dateRange.startDate;
      }
      if (dateRange?.endDate) {
        searchCriteria.createdAtEnd = dateRange.endDate;
      }

      const response = await api.post(
        `/program/fetchStartups`,
        {
          schemeId: schemeID,
        },
        {
          params: {
            itemsPerPage,
            currentPage,
            paramTotalCount: true,
            searchColumnsAndValues: JSON.stringify(searchCriteria),
            orderBy: 'createdAt',
            orderDirection: 'asc',
          },
          withCredentials: true,
        },
      );

      if (response?.data?.success) {
        dispatch({
          type: TYPES.FETCH_INCUBATED_STARTUPS_SUCCESS,
          payload: response.data.data,
        });
      } else {
        dispatch({
          type: TYPES.FETCH_INCUBATED_STARTUPS_FAILURE,
          payload: response.data.message,
        });
      }
    } catch (error) {
      dispatch({
        type: TYPES.FETCH_INCUBATED_STARTUPS_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
    }
  };
};

export const requestDocument = (startupId, docTitle, description) => {
  return async dispatch => {
    const toastId = toast.loading('Requesting document...');
    try {
      dispatch({ type: TYPES.REQUEST_DOC_LOADING });

      const response = await api.post(
        `/incubation/requestDoc`,
        { startupId, docTitle, description },
        {
          withCredentials: true,
        },
      );

      if (response?.data?.success) {
        dispatch({ type: TYPES.REQUEST_DOC_SUCCESS });
        toast.success('Document request sent successfully', { id: toastId });
      } else {
        dispatch({
          type: TYPES.REQUEST_DOC_FAILURE,
          payload: response.data.message,
        });
        toast.error(response.data.message, { id: toastId });
      }
    } catch (error) {
      dispatch({
        type: TYPES.REQUEST_DOC_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
      toast.error(
        error.response?.data?.message || 'Failed to request document',
        { id: toastId },
      );
    }
  };
};

export const approveOrRejectDocument = (docId, approval) => {
  return async dispatch => {
    const toastId = toast.loading(
      approval ? 'Approving document...' : 'Rejecting document...',
    );

    try {
      dispatch({ type: TYPES.APPROVE_REJECT_DOC_LOADING });

      const response = await api.post(
        `/incubation/approveOrRejectDoc`,
        { docId, approval },
        {
          withCredentials: true,
        },
      );

      if (response?.data?.success) {
        dispatch({ type: TYPES.APPROVE_REJECT_DOC_SUCCESS });
        toast.success(
          approval
            ? 'Document approved successfully'
            : 'Document rejected successfully',
          { id: toastId },
        );
      } else {
        dispatch({
          type: TYPES.APPROVE_REJECT_DOC_FAILURE,
          payload: response.data.message,
        });
        toast.error(response.data.message, { id: toastId });
      }
    } catch (error) {
      dispatch({
        type: TYPES.APPROVE_REJECT_DOC_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
      toast.error(error.response?.data?.message || 'Action failed', {
        id: toastId,
      });
    }
  };
};
