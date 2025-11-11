'use client';
import TYPES from '../constant';
import toast from 'react-hot-toast';
import api from '../../../services/api';

//action to fetch equipments or facilities
export const fetchProtoEquipments = () => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.FETCH_PROTO_EQUIPMENTS_REQUEST });

      const response = await api.get(
        `/website/fetchAllProtoTypingEquipments`,
        {
          withCredentials: true,
        },
      );

      if (!response.data?.success) {
        throw new Error(
          response.data.message || 'Failed to fetch prototyping equipments',
        );
      }

      dispatch({
        type: TYPES.FETCH_PROTO_EQUIPMENTS_SUCCESS,
        payload: response.data.data,
      });
    } catch (error) {
      console.error('Error fetching prototyping equipments:', error);
      dispatch({
        type: TYPES.FETCH_PROTO_EQUIPMENTS_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
    }
  };
};

// action to add equipments or facilities
export const addProtoTypingEquipment = equipmentData => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.ADD_PROTO_TYPING_EQUIPMENT_REQUEST });

      const response = await api.post(
        `/website/addProtoTypingEquipment`,
        equipmentData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
          withCredentials: true,
        },
      );
      if (response?.data?.success) {
        dispatch({
          type: TYPES.ADD_PROTO_TYPING_EQUIPMENT_SUCCESS,
          payload: response.data.data,
        });
        toast.success('Prototyping equipment added successfully');
      } else {
        dispatch({
          type: TYPES.ADD_PROTO_TYPING_EQUIPMENT_FAILURE,
          payload: response.data.message || 'Unknown error',
        });
        toast.error(response.data.message || 'Failed to add equipment');
      }
    } catch (error) {
      dispatch({
        type: TYPES.ADD_PROTO_TYPING_EQUIPMENT_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
      toast.error(error.response?.data?.message || 'Failed to add equipment');
    }
  };
};

//action to delete equipment
export const deleteProtoTypingEquipment = equipmentId => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.DELETE_PROTO_TYPING_EQUIPMENT_REQUEST });

      const response = await api.delete(
        `/website/deleteProtoTypingEquipment`,
        {
          data: { id: equipmentId },
          withCredentials: true,
        },
      );
      const success = response?.data?.success || false;
      if (success) {
        dispatch({
          type: TYPES.DELETE_PROTO_TYPING_EQUIPMENT_SUCCESS,
          payload: equipmentId,
        });

        toast.success('Prototyping equipment deleted successfully');
      } else {
        dispatch({
          type: TYPES.DELETE_PROTO_TYPING_EQUIPMENT_FAILURE,
          payload: response.data.message,
        });
        toast.error(response.data.message || 'Failed to delete equipment');
      }
    } catch (error) {
      console.error('Error deleting prototyping equipment:', error);
      dispatch({
        type: TYPES.DELETE_PROTO_TYPING_EQUIPMENT_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
      toast.error(
        error.response?.data?.message ||
          error.message ||
          'Failed to delete equipment',
      );
    }
  };
};


export const fetchIncubatorTeam = () => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.FETCH_INCUBATOR_TEAM_REQUEST });

      const response = await api.get(
        `/website/fetchAllIncubatorTeamMembers`,
        {
          withCredentials: true,
        },
      );

      if (!response.data?.success) {
        throw new Error(
          response.data.message || 'Failed to fetch incubator team members',
        );
      }

      dispatch({
        type: TYPES.FETCH_INCUBATOR_TEAM_SUCCESS,
        payload: response.data.data,
      });

      if (process.env.NODE_ENV === 'development') {
      }
    } catch (error) {
      dispatch({
        type: TYPES.FETCH_INCUBATOR_TEAM_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
    }
  };
};

//action to add incubator team
export const addIncubatorTeamMember = memberData => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.ADD_INCUBATOR_TEAM_MEMBER_REQUEST });

      const response = await api.post(
        `/website/addIncubatorTeamMember`,
        memberData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
          withCredentials: true,
        },
      );

      const success = response?.data?.success || false;

      if (success) {
        dispatch({
          type: TYPES.ADD_INCUBATOR_TEAM_MEMBER_SUCCESS,
          payload: response.data.data,
        });

        toast.success('Incubator team member added successfully');
      } else {
        dispatch({
          type: TYPES.ADD_INCUBATOR_TEAM_MEMBER_FAILURE,
          payload: response.data.message || 'Unknown error',
        });
        toast.error(response.data.message || 'Failed to add team member');
      }
    } catch (error) {
      dispatch({
        type: TYPES.ADD_INCUBATOR_TEAM_MEMBER_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
      toast.error(error.response?.data?.message || 'Failed to add team member');
    }
  };
};

//action to delete incubator team

export const deleteIncubatorTeamMember = memberId => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.DELETE_INCUBATOR_TEAM_MEMBER_REQUEST });

      const response = await api.delete(
        `/website/deleteIncubatorTeamMember`,
        {
          data: { id: memberId },
          withCredentials: true,
        },
      );

      const success = response?.data?.success || false;

      if (success) {
        dispatch({
          type: TYPES.DELETE_INCUBATOR_TEAM_MEMBER_SUCCESS,
          payload: memberId,
        });

        toast.success('Incubator team member deleted successfully');
      } else {
        dispatch({
          type: TYPES.DELETE_INCUBATOR_TEAM_MEMBER_FAILURE,
          payload: response.data.message,
        });
        toast.error(response.data.message || 'Failed to delete team member');
      }
    } catch (error) {
      console.error('Error deleting incubator team member:', error);
      dispatch({
        type: TYPES.DELETE_INCUBATOR_TEAM_MEMBER_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
      toast.error(
        error.response?.data?.message ||
          error.message ||
          'Failed to delete team member',
      );
    }
  };
};

//
// seed committee action
//
//action to fetch seed committee
export const fetchSeedCommittee = () => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.FETCH_SEED_COMMITTEE_REQUEST });

      const response = await api.get(
        `/website/fetchAllSeedManagementCommitteeMember`,
        {
          withCredentials: true,
        },
      );

      if (!response.data?.success) {
        throw new Error(
          response.data.message || 'Failed to fetch seed committee members',
        );
      }

      dispatch({
        type: TYPES.FETCH_SEED_COMMITTEE_SUCCESS,
        payload: response.data.data,
      });

      if (process.env.NODE_ENV === 'development') {
      }
    } catch (error) {
      console.error('Error fetching seed committee members:', error);
      dispatch({
        type: TYPES.FETCH_SEED_COMMITTEE_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
    }
  };
};
//action to add seed committee
export const addSeedManagementCommitteeMember = memberData => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.ADD_SEED_MANAGEMENT_COMMITTEE_MEMBER_REQUEST });

      const response = await api.post(
        `/website/addSeedManagementCommitteeMember`,
        memberData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
          withCredentials: true,
        },
      );

      const success = response?.data?.success || false;

      if (success) {
        dispatch({
          type: TYPES.ADD_SEED_MANAGEMENT_COMMITTEE_MEMBER_SUCCESS,
          payload: response.data.data,
        });

        toast.success('Committee member added successfully');
      } else {
        dispatch({
          type: TYPES.ADD_SEED_MANAGEMENT_COMMITTEE_MEMBER_FAILURE,
          payload: response.data.message || 'Unknown error',
        });
        toast.error(response.data.message || 'Failed to add member');
      }
    } catch (error) {
      dispatch({
        type: TYPES.ADD_SEED_MANAGEMENT_COMMITTEE_MEMBER_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
      toast.error(error.response?.data?.message || 'Failed to add member');
    }
  };
};
//action to delete seed committee
export const deleteSeedManagementCommitteeMember = memberId => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.DELETE_SEED_MANAGEMENT_COMMITTEE_MEMBER_REQUEST });

      const response = await api.delete(
        `/website/deleteSeedManagementCommitteeMember`,
        {
          data: { id: memberId },
          withCredentials: true,
        },
      );
      const success = response?.data?.success || false;

      if (success) {
        dispatch({
          type: TYPES.DELETE_SEED_MANAGEMENT_COMMITTEE_MEMBER_SUCCESS,
          payload: memberId,
        });

        toast.success('Committee member deleted successfully');
      } else {
        dispatch({
          type: TYPES.DELETE_SEED_MANAGEMENT_COMMITTEE_MEMBER_FAILURE,
          payload: response.data.message,
        });
        toast.error(response.data.message || 'Failed to delete member');
      }
    } catch (error) {
      console.error('Error deleting committee member:', error);
      dispatch({
        type: TYPES.DELETE_SEED_MANAGEMENT_COMMITTEE_MEMBER_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
      toast.error(
        error.response?.data?.message ||
          error.message ||
          'Failed to delete member',
      );
    }
  };
};

//
// startup content action
//
// action to fetch partner
export const fetchPartners = () => {
  return async dispatch => {
    dispatch({ type: TYPES.FETCH_PARTNERS_REQUEST }); // Dispatch loading state

    try {
      const response = await api.get(
        `/website/fetchAllPartners`,
        {
          withCredentials: true, // Make sure to include credentials if needed
        },
      );

      if (response.data?.success) {
        dispatch({
          type: TYPES.FETCH_PARTNERS_SUCCESS,
          payload: response.data.data, // Assuming the data is in response.data.data
        });
      } else {
        dispatch({
          type: TYPES.FETCH_PARTNERS_FAILURE,
          payload: response.data.message || 'Failed to fetch partners',
        });
      }
    } catch (error) {
      dispatch({
        type: TYPES.FETCH_PARTNERS_FAILURE,
        payload: error.message || 'An error occurred',
      });
    }
  };
};

//action to add partner
export const addPartner = partnerData => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.ADD_PARTNER_REQUEST });

      const response = await api.post(
        `/website/addPartner`,
        partnerData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
          withCredentials: true,
        },
      );

      const success = response?.data?.success || false;

      if (success) {
        dispatch({
          type: TYPES.ADD_PARTNER_SUCCESS,
          payload: response.data.data,
        });

        toast.success('Partner added successfully');
      } else {
        dispatch({
          type: TYPES.ADD_PARTNER_FAILURE,
          payload: response.data.message || 'Unknown error',
        });
        toast.error(response.data.message || 'Failed to add partner');
      }
    } catch (error) {
      dispatch({
        type: TYPES.ADD_PARTNER_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
      toast.error(error.response?.data?.message || 'Failed to add partner');
    }
  };
};

//action to delete partner
export const deletePartner = partnerId => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.DELETE_PARTNER_REQUEST });

      const response = await api.delete(
        `/website/deletePartner`,
        {
          data: { id: partnerId },
          withCredentials: true,
        },
      );

      const success = response?.data?.success || false;

      if (success) {
        dispatch({
          type: TYPES.DELETE_PARTNER_SUCCESS,
          payload: partnerId,
        });

        toast.success('Partner deleted successfully');
      } else {
        dispatch({
          type: TYPES.DELETE_PARTNER_FAILURE,
          payload: response.data.message,
        });
        toast.error(response.data.message || 'Failed to delete partner');
      }
    } catch (error) {
      console.error('Error deleting partner:', error);
      dispatch({
        type: TYPES.DELETE_PARTNER_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
      toast.error(
        error.response?.data?.message ||
          error.message ||
          'Failed to delete partner',
      );
    }
  };
};

export const addPortfolioStartup = startupData => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.ADD_PORTFOLIO_STARTUP_REQUEST });

      const response = await api.post(
        `/website/addPortfolioStartup`,
        startupData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
          withCredentials: true,
        },
      );

      const success = response?.data?.success || false;

      if (success) {
        dispatch({
          type: TYPES.ADD_PORTFOLIO_STARTUP_SUCCESS,
          payload: response.data.data,
        });

        toast.success('Startup added successfully');
      } else {
        dispatch({
          type: TYPES.ADD_PORTFOLIO_STARTUP_FAILURE,
          payload: response.data.message || 'Unknown error',
        });
        toast.error(response.data.message || 'Failed to add Startup');
      }
    } catch (error) {
      dispatch({
        type: TYPES.ADD_PORTFOLIO_STARTUP_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
      toast.error(error.response?.data?.message || 'Failed to add startup');
    }
  };
};

export const fetchPortfolioStartups = () => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.FETCH_PORTFOLIO_STARTUPS_REQUEST });

      const response = await api.get(
        `/website/fetchAllPortfolioStartups`,
        {
          withCredentials: true,
        },
      );

      if (!response.data?.success) {
        throw new Error(response.data.message || 'Failed to fetch startups');
      }

      dispatch({
        type: TYPES.FETCH_PORTFOLIO_STARTUPS_SUCCESS,
        payload: response.data.data,
      });

      if (process.env.NODE_ENV === 'development') {
      }
    } catch (error) {
      console.error('Error fetching startups:', error);
      dispatch({
        type: TYPES.FETCH_PORTFOLIO_STARTUPS_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
    }
  };
};

export const deletePortfolioStartup = startupId => {
  return async dispatch => {
    try {
      dispatch({ type: TYPES.DELETE_PORTFOLIO_STARTUP_REQUEST });

      const response = await api.delete(
        `/website/deletePortfolioStartup`,
        {
          data: { id: startupId },
          withCredentials: true,
        },
      );

      const success = response?.data?.success || false;

      if (success) {
        dispatch({
          type: TYPES.DELETE_PORTFOLIO_STARTUP_SUCCESS,
          payload: startupId,
        });

        toast.success('Startup deleted successfully');
      } else {
        dispatch({
          type: TYPES.DELETE_PORTFOLIO_STARTUP_FAILURE,
          payload: response.data.message,
        });
        toast.error(response.data.message || 'Failed to delete startup');
      }
    } catch (error) {
      console.error('Error deleting startup:', error);
      dispatch({
        type: TYPES.DELETE_PORTFOLIO_STARTUP_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
      toast.error(
        error.response?.data?.message ||
          error.message ||
          'Failed to delete startup',
      );
    }
  };
};
