'use client';
import TYPES from '../constant';
import {
  FETCH_PANEL_MEMBER,
  REMOVE_PANEL_MEMBER,
  ADD_PANEL_MEMBER,
  CREATE_GUEST,
} from '../../../APiEndPoints/ApiEndPoints';
import toast from 'react-hot-toast';
import api from '../../../services/api';
export const fetchPanelMember = ({
  currentPage = 1,
  filterStatus = 1,
  searchParam,
  schemeId,
}) => {
  const search = searchParam ? { name: searchParam } : {};
  return async dispatch => {
    try {
      dispatch({
        type: TYPES.FETCH_PANEL_MEMBER_LOADING,
        payload: '',
      });

      const response = await api.post(
        `${FETCH_PANEL_MEMBER}?itemsPerPage=${10}&currentPage=${currentPage}&orderBy=createdAt&orderDirection=des&paramTotalCount=true&filterStatus=${filterStatus}&searchColumnsAndValues=${encodeURIComponent(
          JSON.stringify(search),
        )}`,
        {
          schemeId: schemeId,
        },
        {
          withCredentials: true,
        },
      );

      const success = response?.data?.success || false;

      if (success) {
        dispatch({
          type: TYPES.FETCH_PANEL_MEMBER_SUCCESS,
          payload: response.data.data,
        });
      } else {
        dispatch({
          type: TYPES.FETCH_PANEL_MEMBER_FAILURE,
          payload: response.data.message,
        });
        toast.error(
          response.data.message || 'Error occurred while fetching activity',
        );
      }
    } catch (error) {
      dispatch({
        type: TYPES.FETCH_PANEL_MEMBER_FAILURE,
        payload: error.message,
      });
      toast.error(error.message || 'Error occurred');
    }
  };
};

export const removePanelMember = ({
  schemeId,
  toRemovePanelMembers,
  setRefresh,
}) => {
  return async dispatch => {
    try {
      dispatch({
        type: TYPES.REMOVE_PANEL_MEMBER_LOADING,
        payload: '',
      });

      const response = await api.post(
        `${REMOVE_PANEL_MEMBER}`,

        {
          schemeId: schemeId,
          toRemovePanelMembers: toRemovePanelMembers,
        },
        {
          withCredentials: true,
        },
      );

      const success = response?.data?.success || false;

      if (success) {
        toast.success('member removed succefully');
        setRefresh(true);
        dispatch({
          type: TYPES.REMOVE_PANEL_MEMBER_SUCCESS,
          payload: response.data.data,
        });
      } else {
        dispatch({
          type: TYPES.REMOVE_PANEL_MEMBER_FAILURE,
          payload: response.data.message,
        });
        toast.error(response.data.message || 'Error occurred ');
      }
    } catch (error) {
      dispatch({
        type: TYPES.REMOVE_PANEL_MEMBER_FAILURE,
        payload: error.message,
      });
      toast.error(error.message || 'Error occurred');
    }
  };
};
export const addPanelMember = ({ schemeId, toAddPanelMembers, setRefresh }) => {
  return async dispatch => {
    try {
      dispatch({
        type: TYPES.ADD_PANEL_MEMBER_LOADING,
        payload: '',
      });

      const response = await api.post(
        `${ADD_PANEL_MEMBER}`,

        {
          schemeId: schemeId,
          toAddPanelMembers: toAddPanelMembers,
        },
        {
          withCredentials: true,
        },
      );

      const success = response?.data?.success || false;

      if (success) {
        toast.success('member added succefully');
        setRefresh(true);

        dispatch({
          type: TYPES.ADD_PANEL_MEMBER_SUCCESS,
          payload: response.data.data,
        });
      } else {
        dispatch({
          type: TYPES.ADD_PANEL_MEMBER_FAILURE,
          payload: response.data.message,
        });
        toast.error(response.data.message || 'Error occurred ');
      }
    } catch (error) {
      dispatch({
        type: TYPES.ADD_PANEL_MEMBER_FAILURE,
        payload: error.message,
      });
      toast.error(error.message || 'Error occurred');
    }
  };
};

export const createGuest = ({ name, email, phone, schemeId }) => {
  return async dispatch => {
    try {
      dispatch({
        type: TYPES.CREATE_GUEST_LOADING,
        payload: '',
      });

      if (!name || !email || !phone) {
        toast.error('Please fill all the fields');
        dispatch({
          type: TYPES.CREATE_GUEST_FAILURE,
          payload: 'Please fill all the fields',
        });
      } else {
        const response = await api.post(
          `${CREATE_GUEST}`,

          {
            name,
            email,
            phone,
            schemeId,
          },
          {
            withCredentials: true,
          },
        );

        const success = response?.data?.success || false;
        if (success) {
          toast.success('Guest created successfully');

          dispatch({
            type: TYPES.CREATE_GUEST_SUCCESS,
            payload: response.data.data,
          });
        } else {
          toast.error(response.data.message || 'Error occurred');
          dispatch({
            type: TYPES.CREATE_GUEST_FAILURE,
            payload: response.data.message || 'Error occurred',
          });
        }
      }
    } catch (error) {
      toast.error(error?.response?.data.message || 'Error occurred');
      dispatch({
        type: TYPES.CREATE_GUEST_FAILURE,
        payload: error.message || 'Error occurred',
      });
    }
  };
};
