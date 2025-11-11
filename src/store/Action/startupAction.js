'use client';
import TYPES from '../constant';
import toast from 'react-hot-toast';
import {
  FETCH_STARTUP_DETAILS,
  PUT_UNDER_EVALUTION,
  CHANGE_EVALUTION_DATE,
  FINAL_REVIEW,
  REQUEST_CHANGE_REGISTRATION,
  DELETE_CHANGES,
  DIRECT_REVIEW,
  FETCH_EVALUATION_SCORES,
  REJECT_STARTUP,
  ONBOARD_STARTUP,
  MANUAL_REGISTRATION,
} from '../../../APiEndPoints/ApiEndPoints';
import api from '../../../services/api';

export const getStartupDetail = startupId => {
  return async dispatch => {
    try {
      dispatch({
        type: TYPES.FETCH_STARTUP_DETAILS_LOADING,
      });

      const response = await api.get(`${FETCH_STARTUP_DETAILS}/${startupId}`, {
        withCredentials: true,
      });

      if (response?.data?.success) {
        const startupDetails = response?.data?.data;

        dispatch({
          type: TYPES.FETCH_STARTUP_DETAILS_SUCCESS,
          payload: startupDetails,
        });
      } else {
        dispatch({
          type: TYPES.FETCH_STARTUP_DETAILS_FAILURE,
          payload: response?.data?.message,
        });
        toast.error(
          response?.data?.message || 'Failed to fetch startup details',
        );
      }
    } catch (error) {
      // Error case
      console.error(error);
      dispatch({
        type: TYPES.FETCH_STARTUP_DETAILS_FAILURE,
        payload: error?.message,
      });
      toast.error(
        error?.message || 'Error occurred while fetching startup details',
      );
    }
  };
};

export const requestChangeRegistration = (
  registrationId,
  changesData,
  setSelectedButton,
) => {
  return async dispatch => {
    try {
      dispatch({
        type: TYPES.REQUEST_CHANGE_REGISTRATION_LOADING,
      });
      const response = await api.post(
        `${REQUEST_CHANGE_REGISTRATION}`,
        { registrationId, changes: changesData },
        {
          withCredentials: true,
        },
      );

      if (response?.data?.success) {
        dispatch({
          type: TYPES.REQUEST_CHANGE_REGISTRATION_SUCCESS,
          payload: response?.data,
        });
        toast.success('Changes requested successfully! ');
        dispatch(getStartupDetail(registrationId));
        setSelectedButton(4);
      } else {
        dispatch({
          type: TYPES.REQUEST_CHANGE_REGISTRATION_FAILURE,
          payload: response?.data?.message,
        });
        toast.error(response?.data?.message || 'Failed to request changes');
      }
    } catch (error) {
      dispatch({
        type: TYPES.REQUEST_CHANGE_REGISTRATION_FAILURE,
        payload: error?.message,
      });
      toast.error(error?.message || 'Error occurred while requesting changes');
    }
  };
};

export const submitFinalReview = (
  registrationId,
  acceptedChanges,
  rejectedChanges,
) => {
  return async dispatch => {
    try {
      dispatch({
        type: TYPES.FINAL_REVIEW_LOADING,
      });

      const response = await api.post(
        `${FINAL_REVIEW}`,
        {
          registrationId,
          acceptedChanges,
          rejectedChanges,
        },
        {
          withCredentials: true,
        },
      );

      if (response?.data?.success) {
        dispatch({
          type: TYPES.FINAL_REVIEW_SUCCESS,
          payload: response?.data?.data,
        });
        toast.success('Changes reviewd submitted successfully!');
        dispatch(getStartupDetail(registrationId));
      } else {
        dispatch({
          type: TYPES.FINAL_REVIEW_FAILURE,
          payload: response?.data?.message,
        });
        toast.error(
          response?.data?.message || 'Failed to submit changes review',
        );
      }
    } catch (error) {
      dispatch({
        type: TYPES.FINAL_REVIEW_FAILURE,
        payload: error?.message,
      });
      toast.error(
        error?.message || 'Error occurred while submitting changes review',
      );
    }
  };
};

export const deleteChange = (registrationId, toDeleteRequestedChanges) => {
  return async dispatch => {
    try {
      dispatch({
        type: TYPES.DELETE_CHANGE_LOADING,
      });

      const response = await api.post(
        `${DELETE_CHANGES}`,
        {
          registrationId,
          toDeleteRequestedChanges,
        },
        {
          withCredentials: true,
        },
      );

      if (response?.data?.success) {
        dispatch({
          type: TYPES.DELETE_CHANGE_SUCCESS,
          payload: response?.data,
        });
        toast.success('Change deleted successfully!');
        dispatch(getStartupDetail(registrationId));
      } else {
        dispatch({
          type: TYPES.DELETE_CHANGE_FAILURE,
          payload: response?.data?.message,
        });
        toast.error(response?.data?.message || 'Failed to delete change');
      }
    } catch (error) {
      dispatch({
        type: TYPES.DELETE_CHANGE_FAILURE,
        payload: error?.message,
      });
      toast.error(error?.message || 'Error occurred while deleting change');
    }
  };
};

export const directReviewStartup = registrationId => async dispatch => {
  try {
    dispatch({ type: TYPES.DIRECT_REVIEW_REQUEST });

    const response = await api.post(
      `${DIRECT_REVIEW}`,
      {
        registrationId,
      },
      {
        withCredentials: true,
      },
    );
    if (response?.data?.success) {
      dispatch({
        type: TYPES.DIRECT_REVIEW_SUCCESS,
        payload: response.data,
      });
      toast.success('Direct review initiated successfully');
      dispatch(getStartupDetail(registrationId));
    } else {
      dispatch({
        type: TYPES.DIRECT_REVIEW_FAILURE,
        payload: response.data.message,
      });
      toast.error(response.data.message || 'Failed to initiate direct review');
    }
  } catch (error) {
    dispatch({
      type: TYPES.DIRECT_REVIEW_FAILURE,
      payload: error.response?.data?.message || 'Something went wrong',
    });
    toast.error(error.response?.data?.message || 'Something went wrong');
  }
};

export const putUnderEvaluation = (registrationId, date) => async dispatch => {
  try {
    dispatch({ type: TYPES.PUT_UNDER_EVALUTION_LOADING });

    const response = await api.post(
      `${PUT_UNDER_EVALUTION}`,
      {
        registrationId,
        evaluationDate: date,
      },
      {
        withCredentials: true,
      },
    );

    if (response?.data?.success) {
      dispatch({
        type: TYPES.PUT_UNDER_EVALUTION_SUCCESS,
        payload: response.data,
      });

      dispatch(getStartupDetail(registrationId));
    } else {
      dispatch({
        type: TYPES.PUT_UNDER_EVALUTION_FAILURE,
        payload: response.data.message,
      });
      toast.error(response.data.message || 'Failed to initiate direct review');
    }
  } catch (error) {
    dispatch({
      type: TYPES.PUT_UNDER_EVALUTION_FAILURE,
      payload: error.response?.data?.message || 'Something went wrong',
    });
    toast.error(error.response?.data?.message || 'Something went wrong');
  }
};
export const changeEvalutionDate = (registrationId, date) => async dispatch => {
  dispatch({ type: TYPES.PUT_UNDER_EVALUTION_LOADING });

  const toastId = toast.loading('Updating evaluation date...');

  try {
    const response = await api.post(
      `${CHANGE_EVALUTION_DATE}`,
      {
        registrationId: registrationId.toString(),
        newDate: date,
      },
      {
        withCredentials: true,
      },
    );

    if (response?.data?.success) {
      dispatch({
        type: TYPES.PUT_UNDER_EVALUTION_SUCCESS,
        payload: response.data,
      });

      dispatch(getStartupDetail(registrationId));

      toast.success('Evaluation date updated successfully', { id: toastId });
    } else {
      dispatch({
        type: TYPES.PUT_UNDER_EVALUTION_FAILURE,
        payload: response.data.message,
      });
      toast.error(response.data.message || 'Failed to update evaluation date', {
        id: toastId,
      });
    }
  } catch (error) {
    dispatch({
      type: TYPES.PUT_UNDER_EVALUTION_FAILURE,
      payload: error.response?.data?.message || 'Something went wrong',
    });
    toast.error(error.response?.data?.message || 'Something went wrong', {
      id: toastId,
    });
  }
};

export const fetchEvaluationScores = regid => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.FETCH_EVALUATION_SCORES_LOADING });

      const response = await api.get(`${FETCH_EVALUATION_SCORES}/${regid}`, {
        withCredentials: true,
      });

      if (response?.data?.success) {
        dispatch({
          type: TYPES.FETCH_EVALUATION_SCORES_SUCCESS,
          payload: response?.data?.data,
        });
      } else {
        dispatch({
          type: TYPES.FETCH_EVALUATION_SCORES_FAILURE,
          payload: response?.data?.message,
        });
        // toast.error(response?.data?.message || "Failed to fetch evaluation scores");
      }
    } catch (error) {
      dispatch({
        type: TYPES.FETCH_EVALUATION_SCORES_FAILURE,
        payload: error?.message,
      });
      // toast.error(error?.message || "Error occurred while fetching evaluation scores");
    }
  };
};

export const rejectStartup = regid => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.REJECT_STARTUP_LOADING });

      const response = await api.get(`${REJECT_STARTUP}/${regid}`, {
        withCredentials: true,
      });

      if (response?.data?.success) {
        dispatch({ type: TYPES.REJECT_STARTUP_SUCCESS });
        toast.success('Startup rejected successfully!');
      } else {
        dispatch({
          type: TYPES.REJECT_STARTUP_FAILURE,
          payload: response?.data?.message,
        });
        toast.error(response?.data?.message || 'Failed to reject startup');
      }
    } catch (error) {
      dispatch({
        type: TYPES.REJECT_STARTUP_FAILURE,
        payload: error?.message,
      });
      toast.error(error?.message || 'Error occurred while rejecting startup');
    }
  };
};

export const onboardStartup = regid => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.ONBOARD_STARTUP_LOADING });

      const response = await api.get(
        `${ONBOARD_STARTUP}/${regid}`,

        {
          withCredentials: true,
        },
      );

      if (response?.data?.success) {
        dispatch({ type: TYPES.ONBOARD_STARTUP_SUCCESS });
        toast.success('Startup onboarded successfully!');
      } else {
        dispatch({
          type: TYPES.ONBOARD_STARTUP_FAILURE,
          payload: response?.data?.message,
        });
        toast.error(response?.data?.message || 'Failed to onboard startup');
      }
    } catch (error) {
      dispatch({
        type: TYPES.ONBOARD_STARTUP_FAILURE,
        payload: error?.message,
      });
      toast.error(error?.message || 'Error occurred while onboarding startup');
    }
  };
};

export const addManualStartup = startupData => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.MANUALLY_REGISTER_STARTUP_LOADING });

      const response = await api.post(`${MANUAL_REGISTRATION}`, startupData, {
        withCredentials: true,
      });

      if (response?.data?.success) {
        dispatch({ type: TYPES.MANUALLY_REGISTER_STARTUP_SUCCESS });
        toast.success('Startup registered successfully!');
      } else {
        dispatch({
          type: TYPES.MANUALLY_REGISTER_STARTUP_FAILURE,
          payload: response?.data?.message,
        });
        toast.error(response?.data?.message || 'Failed to register startup');
      }
    } catch (error) {
      dispatch({
        type: TYPES.MANUALLY_REGISTER_STARTUP_FAILURE,
        payload: error?.message,
      });
      toast.error(error?.message || 'Error occurred while registering startup');
    }
  };
};
