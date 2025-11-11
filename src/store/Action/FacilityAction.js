import TYPES from '../constant';
import toast from 'react-hot-toast';
import api from '../../../services/api';

export const fetchResources = () => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.FETCH_RESOURCES_LOADING });

      const response = await api.get(`/incubation/fetchAllResources`, {
        withCredentials: true,
      });

      if (response?.data?.success) {
        dispatch({
          type: TYPES.FETCH_RESOURCES_SUCCESS,
          payload: response?.data?.data,
        });
      } else {
        dispatch({
          type: TYPES.FETCH_RESOURCES_FAILURE,
          payload: response?.data?.message,
        });
        toast.error(response?.data?.message || 'Failed to fetch resources');
      }
    } catch (error) {
      dispatch({
        type: TYPES.FETCH_RESOURCES_FAILURE,
        payload: error?.message,
      });
      toast.error(error?.message || 'Error occurred while fetching resources');
    }
  };
};

export const addResource = (resourceName, totalQuantity) => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.ADD_RESOURCE_LOADING });

      const response = await api.post(
        `/incubation/addResource`,
        { resourceName, totalQuantity },
        {
          withCredentials: true,
        },
      );

      if (response?.data?.success) {
        dispatch(fetchResources());
        dispatch({ type: TYPES.ADD_RESOURCE_SUCCESS });
        toast.success('Resource added successfully!');
      } else {
        dispatch({
          type: TYPES.ADD_RESOURCE_FAILURE,
          payload: response?.data?.message,
        });
        toast.error(response?.data?.message || 'Failed to add resource');
      }
    } catch (error) {
      dispatch({
        type: TYPES.ADD_RESOURCE_FAILURE,
        payload: error?.message,
      });
      toast.error(error?.message || 'Error occurred while adding resource');
    }
  };
};
export const updateResourceQuantity = (resourceId, newQuantity) => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.UPDATE_RESOURCE_QUANTITY_LOADING });

      const response = await api.post(
        `/incubation/changeQuantity`,
        { resourceId, newQuantity },
        {
          withCredentials: true,
        },
      );

      if (response?.data?.success) {
        dispatch(fetchResources());
        dispatch({ type: TYPES.UPDATE_RESOURCE_QUANTITY_SUCCESS });
        toast.success('Resource quantity updated successfully!');
      } else {
        dispatch({
          type: TYPES.UPDATE_RESOURCE_QUANTITY_FAILURE,
          payload: response?.data?.message,
        });
        toast.error(response?.data?.message || 'Failed to update quantity');
      }
    } catch (error) {
      dispatch({
        type: TYPES.UPDATE_RESOURCE_QUANTITY_FAILURE,
        payload: error?.message,
      });
      toast.error(error?.message || 'Error occurred while updating quantity');
    }
  };
};
export const addRoom = roomName => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.ADD_ROOM_LOADING });

      const response = await api.post(
        `/incubation/addOfficeSpace`,
        { roomName },
        {
          withCredentials: true,
        },
      );

      if (response?.data?.success) {
        dispatch(fetchOfficeSpaces());
        dispatch({ type: TYPES.ADD_ROOM_SUCCESS });
        toast.success('Room added successfully!');
      } else {
        dispatch({
          type: TYPES.ADD_ROOM_FAILURE,
          payload: response?.data?.message,
        });
        toast.error(response?.data?.message || 'Failed to add room');
      }
    } catch (error) {
      dispatch({
        type: TYPES.ADD_ROOM_FAILURE,
        payload: error?.message,
      });
      toast.error(error?.message || 'Error occurred while adding room');
    }
  };
};
export const fetchOfficeSpaces = () => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.FETCH_OFFICE_SPACES_LOADING });

      const response = await api.get(`/incubation/fetchAllOfficeSpaces`, {
        withCredentials: true,
      });

      if (response?.data?.success) {
        dispatch({
          type: TYPES.FETCH_OFFICE_SPACES_SUCCESS,
          payload: response?.data?.data,
        });
      } else {
        dispatch({
          type: TYPES.FETCH_OFFICE_SPACES_FAILURE,
          payload: response?.data?.message,
        });
        toast.error(response?.data?.message || 'Failed to fetch office spaces');
      }
    } catch (error) {
      dispatch({
        type: TYPES.FETCH_OFFICE_SPACES_FAILURE,
        payload: error?.message,
      });
      toast.error(
        error?.message || 'Error occurred while fetching office spaces',
      );
    }
  };
};

export const removeOfficeSpace = officeSpaceId => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.REMOVE_OFFICE_SPACE_LOADING });

      const response = await api.get(
        `/incubation/removeOfficeSpace/${officeSpaceId}`,
        {
          withCredentials: true,
        },
      );

      if (response?.data?.success) {
        dispatch(fetchOfficeSpaces());
        dispatch({ type: TYPES.REMOVE_OFFICE_SPACE_SUCCESS });
        toast.success('Office space removed successfully!');
      } else {
        dispatch({
          type: TYPES.REMOVE_OFFICE_SPACE_FAILURE,
          payload: response?.data?.message,
        });
        toast.error(response?.data?.message || 'Failed to remove office space');
      }
    } catch (error) {
      dispatch({
        type: TYPES.REMOVE_OFFICE_SPACE_FAILURE,
        payload: error?.message,
      });
      toast.error(
        error?.message || 'Error occurred while removing office space',
      );
    }
  };
};
