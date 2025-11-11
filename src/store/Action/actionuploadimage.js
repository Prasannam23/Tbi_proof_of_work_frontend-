'use client';
import TYPES from '../constant';
import api from '../../../services/api';

export const uploadImage = (formData) => {
  return async (dispatch) => {
    dispatch({ type: TYPES.UPLOAD_IMAGE_REQUEST });

    try {
      const response = await api.post(
        `/uploadImage`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
          withCredentials: true,
        }
      );

      if (!response.data?.success) {
        throw new Error(response.data?.message || 'Image upload failed');
      }

      dispatch({
        type: TYPES.UPLOAD_IMAGE_SUCCESS,
        payload: response.data.data,
      });
    } catch (error) {
      dispatch({
        type: TYPES.UPLOAD_IMAGE_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
    }
  };
};
