import TYPES from '../constant';

const initialState = {
  loading: false,
  startupDetails: null,
  error: null,
  success: true,
  changesData: null,
  evaluationScores: null,
  evaluationData: null,
};

const StartupReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.DIRECT_REVIEW_REQUEST:
    case TYPES.FETCH_STARTUP_DETAILS_LOADING:
    case TYPES.REQUEST_CHANGE_REGISTRATION_LOADING:
    case TYPES.FINAL_REVIEW_LOADING:
    case TYPES.DELETE_CHANGE_LOADING:
    case TYPES.PUT_UNDER_EVALUTION_LOADING:
    case TYPES.FETCH_EVALUATION_SCORES_LOADING:
    case TYPES.ONBOARD_STARTUP_LOADING:
    case TYPES.REJECT_STARTUP_LOADING:
      return {
        ...state,
        loading: true,
        error: null,
        success: false,
      };
    case TYPES.FETCH_STARTUP_DETAILS_SUCCESS:
      return {
        ...state,
        loading: false,
        startupDetails: action.payload,
        error: null,
        success: true,
      };
    case TYPES.DELETE_CHANGE_SUCCESS:
    case TYPES.FINAL_REVIEW_SUCCESS:
    case TYPES.REQUEST_CHANGE_REGISTRATION_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
        changesData: action.payload,
      };
    case TYPES.PUT_UNDER_EVALUTION_SUCCESS:
    case TYPES.DIRECT_REVIEW_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
        data: action.payload,
      };
    case TYPES.FETCH_EVALUATION_SCORES_SUCCESS:
      return {
        ...state,
        loading: false,
        evaluationScores: action.payload,
        error: null,
        success: true,
      };
    case TYPES.REJECT_STARTUP_SUCCESS:
    case TYPES.ONBOARD_STARTUP_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
        error: null,
      };
    case TYPES.FETCH_EVALUATION_SCORES_FAILURE:
    case TYPES.PUT_UNDER_EVALUTION_FAILURE:
    case TYPES.DELETE_CHANGE_FAILURE:
    case TYPES.FETCH_STARTUP_DETAILS_FAILURE:
    case TYPES.REQUEST_CHANGE_REGISTRATION_FAILURE:
    case TYPES.FINAL_REVIEW_FAILURE:
    case TYPES.DIRECT_REVIEW_FAILURE:
    case TYPES.ONBOARD_STARTUP_FAILURE:
    case TYPES.REJECT_STARTUP_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        success: false,
      };

    default:
      return state;
  }
};

export default StartupReducer;
