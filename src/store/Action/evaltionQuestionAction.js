import {
  FETCH_EVALUATION_QUESTION,
  ADD_EVALUATION_QUESTION,
  REMOVE_EVALUATION_QUESTION,
} from '../../../APiEndPoints/ApiEndPoints';
import TYPES from '../constant';
import toast from 'react-hot-toast';
import api from '../../../services/api';

export const fetchEvaluationQuestion = schemeId => async dispatch => {
  try {
    dispatch({ type: TYPES.FETCH_EVALUATION_QUESTION_LOADING });

    const response = await api.post(
      `${FETCH_EVALUATION_QUESTION}`,
      { schemeId },
      {
        withCredentials: true,
      },
    );

    if (response?.data?.success) {
      dispatch({
        type: TYPES.FETCH_EVALUATION_QUESTION_SUCCESS,
        payload: response?.data?.data,
      });
    } else {
      dispatch({
        type: TYPES.FETCH_EVALUATION_QUESTION_FAILURE,
        payload: response.data.message,
      });
      toast.error(
        response.data.message || 'Failed to fetch evaluation questions',
      );
    }
  } catch (error) {
    dispatch({
      type: TYPES.FETCH_EVALUATION_QUESTION_FAILURE,
      payload: error.response?.data?.message || 'Something went wrong',
    });
    toast.error(error.response?.data?.message || 'Something went wrong');
  }
};

export const addEvaluationQuestion =
  (schemeId, questions) => async dispatch => {
    try {
      dispatch({ type: TYPES.ADD_EVALUATION_QUESTION_LOADING });

      const response = await api.post(
        `${ADD_EVALUATION_QUESTION}`,
        { schemeId, questions },
        {
          withCredentials: true,
        },
      );

      if (response?.data?.success) {
        dispatch({
          type: TYPES.ADD_EVALUATION_QUESTION_SUCCESS,
          payload: response?.data?.data,
        });
        toast.success('Question added successfully!');
        dispatch(fetchEvaluationQuestion(schemeId));
      } else {
        dispatch({
          type: TYPES.ADD_EVALUATION_QUESTION_FAILURE,
          payload: response.data.message,
        });
        toast.error(response.data.message || 'Failed to add question');
      }
    } catch (error) {
      dispatch({
        type: TYPES.ADD_EVALUATION_QUESTION_FAILURE,
        payload: error.response?.data?.message || 'Something went wrong',
      });
      toast.error(error.response?.data?.message || 'Something went wrong');
    }
  };

export const removeEvaluationQuestion =
  (schemeId, toRemoveEvaluationQuestions) => async dispatch => {
    try {
      dispatch({ type: TYPES.REMOVE_EVALUATION_QUESTION_LOADING });

      const response = await api.post(
        `${REMOVE_EVALUATION_QUESTION}`,
        { schemeId, toRemoveEvaluationQuestions },
        {
          withCredentials: true,
        },
      );

      if (response?.data?.success) {
        dispatch({
          type: TYPES.REMOVE_EVALUATION_QUESTION_SUCCESS,
          payload: toRemoveEvaluationQuestions,
        });

        dispatch(fetchEvaluationQuestion(schemeId));
      } else {
        dispatch({
          type: TYPES.REMOVE_EVALUATION_QUESTION_FAILURE,
          payload: response.data.message,
        });
        toast.error(response.data.message || 'Failed to remove question(s)');
      }
    } catch (error) {
      dispatch({
        type: TYPES.REMOVE_EVALUATION_QUESTION_FAILURE,
        payload: error.response?.data?.message || 'Something went wrong',
      });
      toast.error(error.response?.data?.message || 'Something went wrong');
    }
  };
