'use client';
import TYPES from '../constant';
import { Admin_Detail } from '../../../APiEndPoints/ApiEndPoints';
import toast from 'react-hot-toast';
import api from '../../../services/api';

export const getAdminDetails = () => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.Admin_Detail });

      const response = await api.get(`${Admin_Detail}`, {
        withCredentials: true,
      });
      const success = response?.data?.success || false;
      if (success) {
        dispatch({
          type: TYPES.Admin_Detail_SUCCESS,
          payload: response.data.data,
        });
      } else {
        dispatch({
          type: TYPES.Admin_Detail_FAILURE,
          payload: response.data.message,
        });
      }
    } catch (error) {
      console.error('Error occurred during API call:', error);
      dispatch({
        type: TYPES.Admin_Detail_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
    }
  };
};

export const updateAdminProfile = admin => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.Edit_Admin_Detail });

      const response = await api.post(
        `/admin/updateDetails`,
        { admin },
        {
          withCredentials: true,
        },
      );
      if (response?.data?.success) {
        dispatch({
          type: TYPES.Edit_Admin_Detail_SUCCESS,
          payload: response.data.data,
        });
        toast.success('Admin detail updated');
        dispatch(getAdminDetails());
      } else {
        dispatch({
          type: TYPES.Edit_Admin_Detail_FAILURE,
          payload: response.data.message,
        });
      }
    } catch (error) {
      dispatch({
        type: TYPES.Edit_Admin_Detail_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
    }
  };
};
export const changePassword = (oldPassword, newPassword, username) => {
  return async dispatch => {
    const toastId = toast.loading('Changing password...');

    try {
      dispatch({ type: TYPES.Change_Password });

      const response = await api.post(
        `/admin/changepassword`,
        { oldPassword, newPassword, username: 'admin' },
        {
          withCredentials: true,
        },
      );
      if (response?.data?.success) {
        dispatch({ type: TYPES.Change_Password_SUCCESS });
        toast.success('Password changed successfully!', { id: toastId });
      } else {
        dispatch({
          type: TYPES.Change_Password_FAILURE,
          payload: response.data.message,
        });
        toast.error(response.data.message || 'Password change failed', {
          id: toastId,
        });
      }
    } catch (error) {
      dispatch({
        type: TYPES.Change_Password_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
      toast.error(error.response?.data?.message || 'Error changing password', {
        id: toastId,
      });
    }
  };
};
export const uploadAvatar = file => {
  return async dispatch => {
    const toastId = toast.loading('Uploading avatar...');

    try {
      dispatch({ type: TYPES.UPLOAD_AVATAR_LOADING });

      const formData = new FormData();
      formData.append('avatar', file);

      const response = await api.post(`/admin/uploadAvatar`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        withCredentials: true,
      });

      if (response?.data?.success) {
        dispatch({
          type: TYPES.UPLOAD_AVATAR_SUCCESS,
          payload: response?.data?.data,
        });
        toast.success('Avatar uploaded successfully!', { id: toastId });
        dispatch(getAdminDetails());
      } else {
        dispatch({
          type: TYPES.UPLOAD_AVATAR_FAILURE,
          payload: response?.data?.message,
        });
        toast.error(response?.data?.message || 'Avatar upload failed', {
          id: toastId,
        });
      }
    } catch (error) {
      dispatch({ type: TYPES.UPLOAD_AVATAR_FAILURE, payload: error?.message });
      toast.error(error?.message || 'Error occurred while uploading avatar', {
        id: toastId,
      });
    }
  };
};
