import TYPES from '../constant';

const initialState = {
  loading: false,
  success: false,
  managersData: [],
  managerData: null,
  error: null,
};
const ManagerReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.FETCH_ALL_MANAGER_LOADING:
    case TYPES.GET_MANAGER_DETAILS_LOADING:
    case TYPES.REMOVE_MANAGER_LOADING:
    case TYPES.ASSIGN_MANAGER_LOADING:
    case TYPES.EDIT_MANAGER_DETAILS_LOADING:
    case TYPES.ADD_MANAGER_LOADING:
    case TYPES.DELETE_MANAGER_LOADING:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case TYPES.FETCH_ALL_MANAGER_SUCCESS:
      return {
        ...state,
        loading: false,
        managersData: action.payload,
        success: true,
      };
    case TYPES.GET_MANAGER_DETAILS_SUCCESS:
      return {
        ...state,
        loading: false,
        managerData: action.payload,
        success: true,
      };
    case TYPES.REMOVE_MANAGER_SUCCESS:
    case TYPES.ASSIGN_MANAGER_SUCCESS:
    case TYPES.EDIT_MANAGER_DETAILS_SUCCESS:
    case TYPES.ADD_MANAGER_SUCCESS:
    case TYPES.DELETE_MANAGER_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
      };
    case TYPES.FETCH_ALL_MANAGER_FAILURE:
    case TYPES.GET_MANAGER_DETAILS_FAILURE:
    case TYPES.REMOVE_MANAGER_FAILURE:
    case TYPES.ASSIGN_MANAGER_FAILURE:
    case TYPES.EDIT_MANAGER_DETAILS_FAILURE:
    case TYPES.ADD_MANAGER_FAILURE:
    case TYPES.DELETE_MANAGER_FAILURE:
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
export default ManagerReducer;