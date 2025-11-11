// store/Reducers/eventReducer.js

import TYPES from '../constant';

const initialState = {
  loading: false,
  eventData: [],
  error: null,
  eventQuestions: [],
  message: '',
  registrations: [],
  data: {},
};

const eventReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.FETCH_EVENTS_LOADING:
    case TYPES.ADD_EVENT_REQUEST:
    case TYPES.FETCH_EVENT_QUESTION_LOADING:
    case TYPES.FETCH_ALL_REGISTRATIONS_REQUEST:
    case TYPES.FETCH_REGISTRATION_DETAILS_LOADING:
    case TYPES.DELETE_EVENT_LOADING:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case TYPES.FETCH_EVENTS_SUCCESS:
      return {
        ...state,
        loading: false,
        eventData: action.payload,
        error: null,
      };
    case TYPES.FETCH_EVENT_QUESTION_SUCCESS:
      return {
        ...state,
        loading: false,
        eventQuestions: action.payload,
        error: null,
      };
    case TYPES.ADD_EVENT_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
        message: action.payload,
      };
    case TYPES.FETCH_ALL_REGISTRATIONS_SUCCESS:
      return {
        ...state,
        loading: false,
        registrations: action.payload,
      };
    case TYPES.FETCH_REGISTRATION_DETAILS_SUCCESS:
      return {
        ...state,
        loading: false,
        data: {
          ...state.data,
          [action.payload.registrationId]: action.payload.details,
        },
      };
    case TYPES.DELETE_EVENT_SUCCESS:
      return{
        ...state,
        loading: false,
        success: true,
      }
    case TYPES.FETCH_EVENTS_FAILURE:
    case TYPES.FETCH_EVENT_QUESTION_FAILURE:
    case TYPES.ADD_EVENT_FAILURE:
    case TYPES.FETCH_ALL_REGISTRATIONS_FAILURE:
    case TYPES.FETCH_REGISTRATION_DETAILS_FAILURE:
    case TYPES.DELETE_EVENT_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
};

export default eventReducer;
