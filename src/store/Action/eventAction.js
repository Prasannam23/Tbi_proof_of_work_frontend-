'use client';
import TYPES from '../constant';
import toast from 'react-hot-toast';
import api from '../../../services/api';
import {
  ADD_EVENT,
  DELETE_EVENT,
  EDIT_EVENT,
  FETCH_ALL_REGISTRATIONS,
  FETCH_EVENT_QUESTION,
  Fetch_Events,
  FETCH_REGISTRATION_DETAILS,
} from '../../../APiEndPoints/ApiEndPoints';

export const addEvent = eventData => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.ADD_EVENT_REQUEST });

      const response = await api.post(`${ADD_EVENT}`, eventData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        withCredentials: true,
      });
      const success = response?.data?.success || false;
      if (success) {
        dispatch({
          type: TYPES.ADD_EVENT_SUCCESS,
          payload: response.data.data,
        });
        toast.success('Event added successfully');
      } else {
        dispatch({
          type: TYPES.ADD_EVENT_FAILURE,
          payload: response.data.message,
        });
        toast.error(response.data.message || 'Failed to add event');
      }
    } catch (error) {
      dispatch({
        type: TYPES.ADD_EVENT_FAILURE,
        payload:
          error.response?.data?.message ||
          error.message ||
          'Failed to add event',
      });
      toast.error(
        error.response?.data?.message || error.message || 'Failed to add event',
      );
    }
  };
};
export const editEvent = eventData => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.EDIT_EVENT_LOADING });

      const response = await api.patch(`${EDIT_EVENT}`, eventData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        withCredentials: true,
      });
      const success = response?.data?.success || false;
      if (success) {
        dispatch({
          type: TYPES.EDIT_EVENT_SUCCESS,
          payload: response.data.data,
        });
        toast.success('Event added successfully');
      } else {
        dispatch({
          type: TYPES.EDIT_EVENT_FAILURE,
          payload: response.data.message,
        });
        toast.error(response.data.message || 'Failed to add event');
      }
    } catch (error) {
      dispatch({
        type: TYPES.EDIT_EVENT_FAILURE,
        payload:
          error.response?.data?.message ||
          error.message ||
          'Failed to add event',
      });
      toast.error(
        error.response?.data?.message || error.message || 'Failed to add event',
      );
    }
  };
};

export const deleteEvent = eventId => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.DELETE_EVENT_LOADING });

      const response = await api.delete(`${DELETE_EVENT}${eventId}`, {
        withCredentials: true,
      });
      const success = response?.data?.success || false;
      if (success) {
        dispatch({
          type: TYPES.DELETE_EVENT_SUCCESS,
          payload: response.data.data,
        });
        toast.success('Event added successfully');
      } else {
        dispatch({
          type: TYPES.DELETE_EVENT_FAILURE,
          payload: response.data.message,
        });
        toast.error(response.data.message || 'Failed to add event');
      }
    } catch (error) {
      dispatch({
        type: TYPES.DELETE_EVENT_FAILURE,
        payload:
          error.response?.data?.message ||
          error.message ||
          'Failed to add event',
      });
      toast.error(
        error.response?.data?.message || error.message || 'Failed to add event',
      );
    }
  };
};
export const fetchEvents = () => {
  return async dispatch => {
    dispatch({ type: TYPES.FETCH_EVENTS_LOADING });

    try {
      const response = await api.get(`${Fetch_Events}`, {
        withCredentials: true,
      });
      if (!response.data?.success) {
        throw new Error(response.data?.message || 'Failed to fetch events');
      }

      dispatch({
        type: TYPES.FETCH_EVENTS_SUCCESS,
        payload: response.data.data,
      });
    } catch (error) {
      dispatch({
        type: TYPES.FETCH_EVENTS_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
    }
  };
};

export const fetchEventQuestions = eventId => {
  return async dispatch => {
    dispatch({ type: TYPES.FETCH_EVENT_QUESTION_LOADING });

    try {
      const response = await api.get(`${FETCH_EVENT_QUESTION}/${eventId}`, {
        withCredentials: true,
      });
      if (!response.data?.success) {
        throw new Error(response.data?.message || 'Failed to fetch events');
      }

      dispatch({
        type: TYPES.FETCH_EVENT_QUESTION_SUCCESS,
        payload: response.data.data,
      });
    } catch (error) {
      dispatch({
        type: TYPES.FETCH_EVENT_QUESTION_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
    }
  };
};

export const fetchAllEventRegistrations = eventId => {
  return async dispatch => {
    dispatch({ type: TYPES.FETCH_ALL_REGISTRATIONS_REQUEST });

    try {
      const response = await api.get(`${FETCH_ALL_REGISTRATIONS}${eventId}`, {
        withCredentials: true,
      });

      const registrations = response?.data?.data || [];

      dispatch({
        type: TYPES.FETCH_ALL_REGISTRATIONS_SUCCESS,
        payload: registrations,
      });
    } catch (error) {
      dispatch({
        type: TYPES.FETCH_ALL_REGISTRATIONS_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
    }
  };
};

export const fetchRegistrationDetails = registrationId => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.FETCH_REGISTRATION_DETAILS_LOADING });

      const response = await api.get(
        `${FETCH_REGISTRATION_DETAILS}${registrationId}`,
        {
          withCredentials: true,
        },
      );

      if (response.data.success) {
        dispatch({
          type: TYPES.FETCH_REGISTRATION_DETAILS_SUCCESS,
          payload: {
            registrationId,
            details: response.data.data,
          },
        });
      } else {
        dispatch({
          type: TYPES.FETCH_REGISTRATION_DETAILS_FAILURE,
          payload: response.data.message,
        });
      }
    } catch (error) {
      dispatch({
        type: TYPES.FETCH_REGISTRATION_DETAILS_FAILURE,
        payload: error.message,
      });
    }
  };
};
