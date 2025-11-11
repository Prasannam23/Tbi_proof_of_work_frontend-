'use client';
import TYPES from '../constant';
import {
  GET_MANAGER_DETAILS,
  EDIT_MANAGER_DETAILS,
} from '../../../APiEndPoints/ApiEndPoints';
import { Fetch_All_Manager } from '../../../APiEndPoints/ApiEndPoints';
import { ASSIGN_MANAGER } from '../../../APiEndPoints/ApiEndPoints';
import toast from 'react-hot-toast';
import { FetchProgram } from './ProgramAction';
import {
  REMOVE_MANAGER,
  ADD_MANAGER,
  DELETE_MANAGER,
} from '../../../APiEndPoints/ApiEndPoints';
import api from '../../../services/api';

export const getManagerDetail = data => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.GET_MANAGER_DETAILS_LOADING });

      const url = `${GET_MANAGER_DETAILS}?managerId=${data.managerId}`;
      const response = await api.get(url, {
        withCredentials: true,
      });

      const success = response?.data?.success || false;

      if (success) {
        let payload = response.data.data;

        dispatch({
          type: TYPES.GET_MANAGER_DETAILS_SUCCESS,
          payload,
        });
      } else {
        dispatch({
          type: TYPES.GET_MANAGER_DETAILS_FAILURE,
          payload: response.data.message,
        });
      }
    } catch (error) {
      console.error('Error occurred during API call:', error);
      dispatch({
        type: TYPES.GET_MANAGER_DETAILS_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
    }
  };
};
export const FetchAllManagers = () => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.FETCH_ALL_MANAGER_LOADING });

      const response = await api.get(
        `${Fetch_All_Manager}?schemeName=allSchemes`,
        {
          withCredentials: true,
        },
      );

      const success = response?.data?.success || false;

      if (success) {
        let payload = response.data.data;
        dispatch({
          type: TYPES.FETCH_ALL_MANAGER_SUCCESS,
          payload,
        });
      } else {
        dispatch({
          type: TYPES.FETCH_ALL_MANAGER_FAILURE,
          payload: response.data.message,
        });
      }
    } catch (error) {
      dispatch({
        type: TYPES.FETCH_ALL_MANAGER_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
    }
  };
};
export const AssignManager = data => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.ASSIGN_MANAGER_LOADING });

      const response = await api.put(
        `${ASSIGN_MANAGER}?schemeName=allSchemes`,
        data,
        {
          withCredentials: true,
        },
      );

      const success = response?.data?.success || false;

      if (success) {
        let payload = response.data.data;
        dispatch({
          type: TYPES.ASSIGN_MANAGER_SUCCESS,
          payload,
        });
        toast.success('Manager assigned succefully');
        dispatch(FetchProgram(data.schemeId));
      } else {
        dispatch({
          type: TYPES.ASSIGN_MANAGER_FAILURE,
          payload: response.data.message,
        });
        toast.error(
          toast.error(response?.data?.message || 'something went wrong'),
        );
      }
    } catch (error) {
      console.error('Error occurred during API call:', error);
      dispatch({
        type: TYPES.ASSIGN_MANAGER_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
      toast.error(
        error?.message ||
          error.response?.data?.message ||
          'something went wrong',
      );
    }
  };
};
export const RemoveManager = data => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.REMOVE_MANAGER_LOADING });
      const response = await api.put(
        `${REMOVE_MANAGER}?schemeName=allSchemes`,
        data,
        {
          withCredentials: true,
        },
      );
      const success = response?.data?.success || false;
      if (success) {
        toast.success('manager removed succefullly');
        let payload = response.data.data;
        dispatch({
          type: TYPES.REMOVE_MANAGER_SUCCESS,
          payload,
        });

        dispatch(FetchProgram(data.schemeId));
      } else {
        dispatch({
          type: TYPES.REMOVE_MANAGER_FAILURE,
          payload: response.data.message,
        });
        toast.error(
          toast.error(response?.data?.message || 'something went wrong'),
        );
      }
    } catch (error) {
      dispatch({
        type: TYPES.REMOVE_MANAGER_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
      toast.error(
        error?.message ||
          error.response?.data?.message ||
          'something went wrong',
      );
    }
  };
};

export const editManagerDetail = manager => {
  return async dispatch => {
    try {
      const url = `${EDIT_MANAGER_DETAILS}`;
      const response = await api.post(
        url,
        manager,

        {
          withCredentials: true,
        },
      );
      const success = response?.data?.success || false;
      if (success) {
        let payload = response.data.data;

        toast.success('Manager detail updated Successfully');
        dispatch({
          type: TYPES.EDIT_MANAGER_DETAILS_SUCCESS,
          payload,
        });
      } else {
        toast.error(response.data.message || 'error');
        dispatch({
          type: TYPES.EDIT_MANAGER_DETAILS_FAILURE,
          payload: response.data.message,
        });
      }
    } catch (error) {
      toast.error(
        error.message || error.response?.data?.message || 'error occures',
      );
      dispatch({
        type: TYPES.EDIT_MANAGER_DETAILS_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
    }
  };
};

export const addManager = manager => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.ADD_MANAGER_LOADING });

      const url = `${ADD_MANAGER}`;
      // Send the API request
      const response = await api.post(
        url,
        manager,

        {
          withCredentials: true,
        },
      );

      const success = response?.data?.success || false;

      if (success) {
        let payload = response.data.data;

        toast.success('manager detail update succefully');
        // dispatch(getManagerDetail(manager.manager))
        dispatch({
          type: TYPES.ADD_MANAGER_SUCCESS,
          payload,
        });
      } else {
        toast.error(response.data.message || 'error');
        dispatch({
          type: TYPES.ADD_MANAGER_FAILURE,
          payload: response.data.message,
        });
      }
    } catch (error) {
      console.error('Error occurred during API call:', error);
      toast.error(
        error.message || error.response?.data?.message || 'error occures',
      );
      dispatch({
        type: TYPES.ADD_MANAGER_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
    }
  };
};

export const deleteManager = (managerId, router) => {
  return async dispatch => {
    managerId = Number(managerId);
    try {
      dispatch({ type: TYPES.DELETE_MANAGER_LOADING });

      const url = `${DELETE_MANAGER}`;
      const response = await api.post(
        url,
        { managerId },

        {
          withCredentials: true,
        },
      );

      const success = response?.data?.success || false;

      if (success) {
        let payload = response.data.data;
        toast.success('manager deleted  succefully');
        dispatch(FetchAllManagers());
        router.push('/admin/createManager');
        dispatch({
          type: TYPES.DELETE_MANAGER_SUCCESS,
          payload,
        });
      } else {
        toast.error(response.data.message || 'error');
        dispatch({
          type: TYPES.DELETE_MANAGER_FAILURE,
          payload: response.data.message,
        });
      }
    } catch (error) {
      console.error('Error occurred during API call:', error);
      toast.error(
        error.message || error.response?.data?.message || 'error occures',
      );
      dispatch({
        type: TYPES.DELETE_MANAGER_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
    }
  };
};
