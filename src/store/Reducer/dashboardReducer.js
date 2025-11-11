import TYPES from '../constant';
const initialState = {
  loading: false,
  ActivityUsers: [],
  error: null,
  success: false,
  activityTableData: {},
  announcementTableData: {},
};

const DashboardReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.ASSIGN_ACTIVITY_USER_LOADING:
    case TYPES.ADD_ACTIVITY_LOADING:
    case TYPES.FETCH_ACTIVITY_LOADING:
    case TYPES.DELETE_ACTIVITY_LOADING:
    case TYPES.ADD_ANNOUNCEMENT_LOADING:
    case TYPES.GET_ANNOUNCEMENT_LOADING:
    case TYPES.DELETE_ANNOUNCEMENT_LOADING:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case TYPES.ASSIGN_ACTIVITY_USER_SUCCESS:
      return {
        ...state,
        loading: false,
        ActivityUsers: action.payload,
        success: true,
      };
    case TYPES.ADD_ACTIVITY_SUCCESS:
    case TYPES.DELETE_ACTIVITY_SUCCESS:
    case TYPES.ADD_ANNOUNCEMENT_SUCCESS:
    case TYPES.DELETE_ANNOUNCEMENT_SUCCESS:
      return {
        ...state,
        loading: false,

        success: true,
      };
    case TYPES.FETCH_ACTIVITY_SUCCESS:
      return {
        ...state,
        loading: false,
        activityTableData: action.payload?.message || {},
        success: true,
      };
    case TYPES.GET_ANNOUNCEMENT_SUCCESS:
      return {
        ...state,
        loading: false,
        announcementTableData: action.payload?.message || {},
        success: true,
      };
    case TYPES.ADD_ANNOUNCEMENT_FAILURE:
    case TYPES.DELETE_ACTIVITY_FAILURE:
    case TYPES.ADD_ACTIVITY_FAILURE:
    case TYPES.ASSIGN_ACTIVITY_USER_FAILURE:
    case TYPES.FETCH_ACTIVITY_FAILURE:
    case TYPES.GET_ANNOUNCEMENT_FAILURE:
    case TYPES.DELETE_ANNOUNCEMENT_FAILURE:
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

export default DashboardReducer;
