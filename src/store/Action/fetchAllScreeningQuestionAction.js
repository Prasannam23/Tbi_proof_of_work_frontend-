'use client';
import TYPES from '../constant';
import {
  FetchALl_Screening_Question,
  Update_Screening_Questions,
} from '../../../APiEndPoints/ApiEndPoints';
import api from '../../../services/api';

export const FetchScreeningQuestion = () => {
  return async dispatch => {
    try {
      dispatch({
        type: TYPES.FetchALl_Screening_Question,
        payload: '',
      });

      const response = await api.post(
        `${FetchALl_Screening_Question}`,
        {},
        {
          withCredentials: true,
        },
      );

      const success = response?.data?.success || false;

      if (success) {
        dispatch({
          type: TYPES.FetchALl_Screening_Question_SUCCESS,
          payload: response.data.data,
        });
      } else {
        dispatch({
          type: TYPES.FetchALl_Screening_Question_FAILURE,
          payload: response.data.message,
        });
      }
    } catch (error) {
      dispatch({
        type: TYPES.FetchALl_Screening_Question_FAILURE,
        payload: error.message,
      });
    }
  };
};

export const updateScreeningQuestions = (schemeId, questions, removals) => {
  return async dispatch => {
    try {
      dispatch({
        type: TYPES.Update_Screening_Question,
        payload: '',
      });

      const response = await api.post(
        `${Update_Screening_Questions}`,
        {
          schemeId,
          toAddQuestions: questions,
          toDeleteQuestions: removals,
        },
        {
          withCredentials: true,
        },
      );
      const success = response?.data?.success || false;

      if (success) {
        dispatch({
          type: TYPES.Update_Screening_Question_SUCCESS,
          payload: response.data.data,
        });
      } else {
        dispatch({
          type: TYPES.Update_Screening_Question_FAILURE,
          payload: response.data.message,
        });
      }
    } catch (error) {
      dispatch({
        type: TYPES.Update_Screening_Question_FAILURE,
        payload: error.message,
      });
    }
  };
};
