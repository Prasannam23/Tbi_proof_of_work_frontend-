import TYPES from '../constant';
import { Create_Scheme as CreateSchemeEndpoint } from '../../../APiEndPoints/ApiEndPoints';
import toast from 'react-hot-toast';
import { FetchSchemes } from './ProgramAction';
import api from '../../../services/api';

export const Create_Scheme = (data, router) => {
  return async dispatch => {
    try {
      dispatch({
        type: TYPES.Create_Scheme,
        payload: '',
      });
      const response = await api.post(`${CreateSchemeEndpoint}`, data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        withCredentials: true,
      });

      const success = response?.data?.success || false;

      if (success) {
        dispatch({
          type: TYPES.Create_Scheme_SUCCESS,
          payload: response.data.data,
        });
        router.push('/admin/program');
        toast.success('Scheme updated successfully');
        dispatch(FetchSchemes());
      } else {
        dispatch({
          type: TYPES.Create_Scheme_FAILURE,
          payload: response.data.message,
        });
      }
    } catch (error) {
      console.error(error);
      dispatch({
        type: TYPES.Create_Scheme_FAILURE,
        payload: error.message,
      });
    }
  };
};
