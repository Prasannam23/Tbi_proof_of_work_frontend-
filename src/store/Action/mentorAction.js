import { toast } from "react-hot-toast";
import TYPES from "../constant"
import api from "../../../services/api";

export const fetchAllMentors = () => async (dispatch) => {
  dispatch({ type: TYPES.FETCH_MENTORS_LOADING });
  const toastId = toast.loading("Fetching mentors...");
  try {
    const { data } = await api.get(
      `/mentor/fetchAllMentors`,
      {
        withCredentials: true,
      }
    );
    toast.success("Mentors fetched successfully", { id: toastId });
    dispatch({ type: TYPES.FETCH_MENTORS_SUCCESS, payload: data });
  } catch (error) {
    toast.error("Failed to fetch mentors", { id: toastId });
    dispatch({
      type: TYPES.FETCH_MENTORS_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

export const addMentor = (mentorData) => async (dispatch) => {
  dispatch({ type: TYPES.ADD_MENTOR_LOADING });
  const toastId = toast.loading("Adding mentor...");
  
  try {
    const { data } = await api.post(
      `/mentor/addMentor`,
      mentorData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      }
    );
    
    // Convert FormData to plain object for Redux store
    const mentorDataObj = Array.from(mentorData.entries()).reduce((obj, [key, value]) => {
      // Don't include File objects in the Redux store payload
      if (!(value instanceof File)) {
        obj[key] = value;
      } else {
        obj[key] = `File: ${value.name}`;
      }
      return obj;
    }, {});
    
    dispatch({ 
      type: TYPES.ADD_MENTOR_SUCCESS, 
      payload: {
        ...data,
        submittedData: mentorDataObj // Include the submitted data for visibility
      } 
    });
    
    toast.success("Mentor added successfully", { id: toastId });
  } catch (error) {
    toast.error("Failed to add mentor", { id: toastId });
    dispatch({
      type: TYPES.ADD_MENTOR_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

export const deleteMentor = (mentorId) => async (dispatch) => {
  dispatch({ type: TYPES.DELETE_MENTOR_LOADING });
  const toastId = toast.loading("Deleting mentor...");

  try {
    await api.get(
      `/mentor/deleteMentor/${mentorId}`,
      {
        withCredentials: true,
      }
    );

    dispatch({ type: TYPES.DELETE_MENTOR_SUCCESS, payload: mentorId });
    toast.success("Mentor deleted successfully", { id: toastId });
  } catch (error) {
    toast.error("Failed to delete mentor", { id: toastId });
    dispatch({
      type: TYPES.DELETE_MENTOR_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

export const searchFounders = (query) => async (dispatch) => {
    dispatch({ type: TYPES.SEARCH_FOUNDERS_LOADING });
    
  
    try {
      const { data } = await api.get(
        `/mentor/searchFounders?q=${query}`,
        {
          withCredentials: true,
        }
      );
  
    
      dispatch({ type: TYPES.SEARCH_FOUNDERS_SUCCESS, payload: data.data });
    } catch (error) {
      
      dispatch({
        type: TYPES.SEARCH_FOUNDERS_FAILURE,
        payload: error?.response?.data?.message || error.message,
      });
    }
  };
  
  export const makeFounderMentor = (founderId) => async (dispatch) => {
    dispatch({ type: TYPES.MAKE_FOUNDER_MENTOR_LOADING });
    const toastId = toast.loading("Promoting founder to mentor...");
  
    try {
      await api.get(
        `/mentor/makeFounderMentor/${founderId}`,
        {
          withCredentials: true,
        }
      );
      toast.success("Founder promoted!", { id: toastId });
      dispatch({ type: TYPES.MAKE_FOUNDER_MENTOR_SUCCESS, payload: founderId });
    } catch (error) {
      toast.error("Promotion failed", { id: toastId });
      dispatch({
        type: TYPES.MAKE_FOUNDER_MENTOR_FAILURE,
        payload: error?.response?.data?.message || error.message,
      });
    }
  };