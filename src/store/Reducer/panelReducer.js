import TYPES from '../constant';
const initialState = {
  loading: false,
  error: null,
  success: false,
  panelMembers: [],
};

const PanelReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.FETCH_PANEL_MEMBER_LOADING:
    case TYPES.ADD_PANEL_MEMBER_LOADING:
    case TYPES.REMOVE_PANEL_MEMBER_LOADING:
    case TYPES.CREATE_GUEST_LOADING:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case TYPES.FETCH_PANEL_MEMBER_SUCCESS:
      return {
        ...state,
        loading: false,
        panelMembers: action.payload,
        success: true,
      };
    case TYPES.CREATE_GUEST_SUCCESS:
    case TYPES.ADD_PANEL_MEMBER_SUCCESS:
    case TYPES.REMOVE_PANEL_MEMBER_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
      };
    case TYPES.ADD_PANEL_MEMBER_FAILURE:
    case TYPES.FETCH_PANEL_MEMBER_FAILURE:
    case TYPES.REMOVE_PANEL_MEMBER_FAILURE:
    case TYPES.CREATE_GUEST_FAILURE:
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

export default PanelReducer;
