'use client';
import TYPES from '../constant';
import {
  FETCH_SCHEMES,
  UPDATE_SCHEME,
  UPDATE_SCHEME_IMAGES,
} from '../../../APiEndPoints/ApiEndPoints';
import toast from 'react-hot-toast';
import api from '../../../services/api';

export const FetchSchemes = () => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.FETCH_SCHEMES_LOADING });
      const schemeName = 'allSchemes';
      const url = `${FETCH_SCHEMES}?schemeName=${encodeURIComponent(schemeName)}`;

      const response = await api.get(url, {
        withCredentials: true,
      });

      const success = response?.data?.success || false;

      if (success) {
        let payload = response.data.data;

        dispatch({
          type: TYPES.FETCH_SCHEMES_SUCCESS,
          payload,
        });
      } else {
        dispatch({
          type: TYPES.FETCH_SCHEMES_FAILURE,
          payload: response.data.message,
        });
      }
    } catch (error) {
      dispatch({
        type: TYPES.FETCH_SCHEMES_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
    }
  };
};

export const FetchProgram = schemeId => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.Fetch_Program });
      const response = await api.get(`${FETCH_SCHEMES}?schemeId=${schemeId}`, {
        withCredentials: true,
      });

      const success = response?.data?.success || false;

      if (success) {
        dispatch({
          type: TYPES.Fetch_Program_SUCCESS,
          payload: response.data.data,
        });
      } else {
        dispatch({
          type: TYPES.Fetch_Program_FAILURE,
          payload: response.data.message,
        });
        toast.error(response.data.message || 'something wrong happen');
      }
    } catch (error) {
      dispatch({
        type: TYPES.Fetch_Program_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
      toast.error(
        error.response?.data?.errors.message ||
          error.message ||
          'erro occureed',
      );
    }
  };
};
export const toggleSchemeStatus = schemeId => {
  return async dispatch => {
    const loadingToast = toast.loading('Updating scheme status...');

    try {
      dispatch({ type: TYPES.TOGGLE_SCHEME_STATUS_LOADING });

      const response = await api.post(
        `/program/toggleRegistrationStatus`,
        { schemeId },
        {
          withCredentials: true,
        },
      );

      if (response?.data?.success) {
        dispatch({
          type: TYPES.TOGGLE_SCHEME_STATUS_SUCCESS,
          payload: response?.data,
        });

        dispatch(FetchProgram(schemeId)).then(() => {
          toast.success('Scheme reg updated successfully!', {
            id: loadingToast,
          });
        });
      } else {
        dispatch({
          type: TYPES.TOGGLE_SCHEME_STATUS_FAILURE,
          payload: response?.data?.message,
        });

        toast.error(
          response?.data?.message || 'Failed to update scheme status',
          {
            id: loadingToast,
          },
        );
      }
    } catch (error) {
      dispatch({
        type: TYPES.TOGGLE_SCHEME_STATUS_FAILURE,
        payload: error?.message,
      });

      toast.error(
        error?.message || 'Error occurred while updating scheme status',
        {
          id: loadingToast,
        },
      );
    }
  };
};
export const updateScheme = schemeData => {
  return async dispatch => {
    const toastId = toast.loading('Updating scheme...');
    try {
      dispatch({ type: TYPES.UPDATE_SCHEME_LOADING });

      const response = await api.post(
        `${UPDATE_SCHEME}`,
        { toUpdateScheme: schemeData },
        {
          withCredentials: true,
        },
      );
      if (response.data.success) {
        dispatch({
          type: TYPES.UPDATE_SCHEME_SUCCESS,
          payload: response.data.data,
        });
        toast.success('Scheme updated successfully!', { id: toastId });
      } else {
        dispatch({
          type: TYPES.UPDATE_SCHEME_FAILURE,
          payload: response.data.message,
        });
        toast.error(response.data.message, { id: toastId });
      }
    } catch (error) {
      dispatch({
        type: TYPES.UPDATE_SCHEME_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
      toast.error(error.response?.data?.message || 'Failed to update scheme', {
        id: toastId,
      });
    }
  };
};

export const updateSchemeImages = (schemeId, imageData) => {
  return async dispatch => {
    const toastId = toast.loading('Updating scheme...');
    try {
      dispatch({ type: TYPES.UPDATE_SCHEME_LOADING });

      const response = await api.post(
        `${UPDATE_SCHEME_IMAGES}/${schemeId}`,
        imageData,
        {
          withCredentials: true,
        },
      );

      if (response.data.success) {
        dispatch({
          type: TYPES.UPDATE_SCHEME_SUCCESS,
          payload: response.data.data,
        });
        toast.success('Scheme updated successfully!', { id: toastId });
      } else {
        dispatch({
          type: TYPES.UPDATE_SCHEME_FAILURE,
          payload: response.data.message,
        });
        toast.error(response.data.message, { id: toastId });
      }
    } catch (error) {
      dispatch({
        type: TYPES.UPDATE_SCHEME_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
      toast.error(error.response?.data?.message || 'Failed to update scheme', {
        id: toastId,
      });
    }
  };
};
