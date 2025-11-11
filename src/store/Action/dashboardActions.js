'use client';
import TYPES from '../constant';
import {
  ASSIGN_ACTIVITY_USER,
  ADD_ACTIVITY,
  FETCH_ACTIVITY,
  DELETE_ACTIVITY,
  ADD_ANNOUNCEMENT,
  GET_ANNOUNCEMENT,
  DELETE_ANNOUNCEMENT,
} from '../../../APiEndPoints/ApiEndPoints';
import toast from 'react-hot-toast';
import api from '../../../services/api';

export const assignActivityUser = () => {
  return async dispatch => {
    try {
      dispatch({
        type: TYPES.ASSIGN_ACTIVITY_USER_LOADING,
        payload: '',
      });

      const response = await api.post(
        `${ASSIGN_ACTIVITY_USER}`,
        {},
        {
          withCredentials: true,
        },
      );

      const success = response?.data?.success || false;

      if (success) {
        dispatch({
          type: TYPES.ASSIGN_ACTIVITY_USER_SUCCESS,
          payload: response.data.data,
        });
      } else {
        dispatch({
          type: TYPES.ASSIGN_ACTIVITY_USER_FAILURE,
          payload: response.data.message,
        });
        toast.error(response.data.message || 'error occured');
      }
    } catch (error) {
      dispatch({
        type: TYPES.ASSIGN_ACTIVITY_USER_FAILURE,
        payload: error.message,
      });
      toast.error(error.message || 'error occured');
    }
  };
};
export const assignActivity = (data, setRefresh) => {
  return async dispatch => {
    try {
      dispatch({
        type: TYPES.ADD_ACTIVITY_LOADING,
        payload: '',
      });

      const response = await api.post(
        `${ADD_ACTIVITY}`,
        data, // bodu
        {
          withCredentials: true,
        },
      );

      const success = response?.data?.success || false;

      if (success) {
        dispatch({
          type: TYPES.ADD_ACTIVITY_SUCCESS,
          payload: response.data.data,
        });
        toast.success('activity added succecfully');
        setRefresh(true);
      } else {
        dispatch({
          type: TYPES.ADD_ACTIVITY_FAILURE,
          payload: response.data.message,
        });
        toast.error(response.data.message || 'error occured');
      }
    } catch (error) {
      dispatch({
        type: TYPES.ADD_ACTIVITY_FAILURE,
        payload: error.message,
      });
      toast.error(error.message || 'error occured');
    }
  };
};

export const fetchActivity = (
  currentPage = 1,
  filterStatus = 0,
  searchParam,
  searchField,
  rowsPerPage = 10,
  startDate = '',
  endDate = '',
) => {
  const itemsPerPage = rowsPerPage;
  let search = {};

  if (searchParam && searchField) {
    search[searchField] = searchParam.toString();
  } else {
    search = { title: '' };
  }

  if (startDate && endDate) {
    search.dateRange = {
      startDate: startDate,
      endDate: endDate,
    };
  } else if (startDate) {
    search.dateRange = {
      startDate: startDate,
    };
  } else if (endDate) {
    search.dateRange = {
      endDate: endDate,
    };
  }

  return async dispatch => {
    try {
      dispatch({
        type: TYPES.FETCH_ACTIVITY_LOADING,
      });
      const response = await api.post(
        `${FETCH_ACTIVITY}?itemsPerPage=${itemsPerPage}&currentPage=${currentPage}&orderBy=createdAt&orderDirection=des&paramTotalCount=true&filterStatus=${filterStatus}&searchColumnsAndValues=${encodeURIComponent(
          JSON.stringify(search),
        )}`,
        {},
        {
          withCredentials: true,
        },
      );

      const success = response?.data?.success || false;

      if (success) {
        dispatch({
          type: TYPES.FETCH_ACTIVITY_SUCCESS,
          payload: response.data,
        });
      } else {
        dispatch({
          type: TYPES.FETCH_ACTIVITY_FAILURE,
          payload: response.data.message,
        });
        toast.error(
          response.data.message || 'Error occurred while fetching activity',
        );
      }
    } catch (error) {
      dispatch({
        type: TYPES.FETCH_ACTIVITY_FAILURE,
        payload: error.message,
      });
      toast.error(error.message || 'Error occurred');
    }
  };
};
export const deleteActivity = (toDeleteActivities, setRefresh) => {
  return async dispatch => {
    try {
      dispatch({
        type: TYPES.DELETE_ACTIVITY_LOADING,
        payload: '',
      });

      const response = await api.post(
        `${DELETE_ACTIVITY}`,
        {
          toDeleteActivities: toDeleteActivities,
        },
        {
          withCredentials: true,
        },
      );

      const success = response?.data?.success || false;

      if (success) {
        dispatch({
          type: TYPES.DELETE_ACTIVITY_SUCCESS,
          payload: response.data.data,
        });

        toast.success('activity deleted succesfully');
        setRefresh(true);
      } else {
        dispatch({
          type: TYPES.DELETE_ACTIVITY_FAILURE,
          payload: response.data.message,
        });
        toast.error(response.data.message || 'error occured');
      }
    } catch (error) {
      dispatch({
        type: TYPES.DELETE_ACTIVITY_FAILURE,
        payload: error.message,
      });
      toast.error(error.message || 'error occured');
    }
  };
};

export const addAnnouncement = (data, setAnnouncementRefresh) => {
  return async dispatch => {
    try {
      dispatch({
        type: TYPES.ADD_ANNOUNCEMENT_LOADING,
        payload: '',
      });

      const response = await api.post(
        `${ADD_ANNOUNCEMENT}`,
        data, // bodu
        {
          withCredentials: true,
        },
      );

      const success = response?.data?.success || false;

      if (success) {
        dispatch({
          type: TYPES.ADD_ANNOUNCEMENT_SUCCESS,
          payload: response.data.data,
        });
        toast.success('announcement added succecfully');
        setAnnouncementRefresh(true);
      } else {
        dispatch({
          type: TYPES.ADD_ANNOUNCEMENT_FAILURE,
          payload: response.data.message,
        });
        toast.error(response.data.message || 'error occured');
      }
    } catch (error) {
      dispatch({
        type: TYPES.ADD_ANNOUNCEMENT_FAILURE,
        payload: error.message,
      });
      toast.error(error.message || 'error occured');
    }
  };
};
export const fetchAnnouncement = (
  currentPage,
  filterStatus,
  searchParam,
  searchField,
  rowsPerPage = 10,
  startDate = '',
  endDate = '',
) => {
  const itemsPerPage = rowsPerPage;
  if (!filterStatus) {
    filterStatus = 1;
  }

  // Build search object
  let search = { title: '' };
  if (searchParam && searchField) {
    search[searchField] = searchParam.toString();
  }

  // Add date filters if provided
  if (startDate && endDate) {
    search.dateRange = {
      startDate: startDate,
      endDate: endDate,
    };
  } else if (startDate) {
    search.dateRange = {
      startDate: startDate,
    };
  } else if (endDate) {
    search.dateRange = {
      endDate: endDate,
    };
  }

  return async dispatch => {
    try {
      dispatch({
        type: TYPES.GET_ANNOUNCEMENT_LOADING,
        payload: '',
      });

      const response = await api.post(
        `${GET_ANNOUNCEMENT}?itemsPerPage=${itemsPerPage}&currentPage=${currentPage}&orderBy=createdAt&orderDirection=des&paramTotalCount=true&filterStatus=${filterStatus}&searchColumnsAndValues=${encodeURIComponent(
          JSON.stringify(search),
        )}`,
        {},
        {
          withCredentials: true,
        },
      );

      const success = response?.data?.success || false;

      if (success) {
        dispatch({
          type: TYPES.GET_ANNOUNCEMENT_SUCCESS,
          payload: response.data,
        });
      } else {
        dispatch({
          type: TYPES.GET_ANNOUNCEMENT_FAILURE,
          payload: response.data.message,
        });
        toast.error(
          response.data.message || 'Error occurred while fetching announcement',
        );
      }
    } catch (error) {
      dispatch({
        type: TYPES.GET_ANNOUNCEMENT_FAILURE,
        payload: error.message,
      });
      toast.error(error.message || 'Error occurred');
    }
  };
};
export const deleteannouncement = (
  toDeleteAnnouncment,
  setAnnouncementRefresh,
) => {
  return async dispatch => {
    try {
      dispatch({
        type: TYPES.DELETE_ANNOUNCEMENT_LOADING,
        payload: '',
      });

      const response = await api.post(
        `${DELETE_ANNOUNCEMENT}`,
        {
          toDeleteAnnouncements: toDeleteAnnouncment,
        },
        {
          withCredentials: true,
        },
      );

      const success = response?.data?.success || false;

      if (success) {
        dispatch({
          type: TYPES.DELETE_ANNOUNCEMENT_SUCCESS,
          payload: response.data.data,
        });

        toast.success('announcement deleted succesfully');
        setAnnouncementRefresh(true);
      } else {
        dispatch({
          type: TYPES.DELETE_ANNOUNCEMENT_FAILURE,
          payload: response.data.message,
        });
        toast.error(response.data.message || 'error occured');
      }
    } catch (error) {
      dispatch({
        type: TYPES.DELETE_ANNOUNCEMENT_FAILURE,
        payload: error.message,
      });
      toast.error(error.message || 'error occured');
    }
  };
};
