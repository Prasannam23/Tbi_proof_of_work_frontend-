import TYPES from '../constant';
const initialState = {
  loading: false,
  data: null,
  error: null,
  success: false,
};

const createSchemeReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.Create_Scheme:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case TYPES.Create_Scheme_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload,
        success: true,
      };
    case TYPES.Create_Scheme_FAILURE:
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

export default createSchemeReducer;
