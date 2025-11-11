import TYPES from '../constant';
const initialState = {
  loading: false,
  data: [],
  error: null,
  success: false,
};

const FetchProgramReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.Fetch_Program:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case TYPES.Fetch_Program_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload,
        success: true,
      };
    case TYPES.Fetch_Program_FAILURE:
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

const toggleSchemeReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.TOGGLE_SCHEME_STATUS_LOADING:
      return { ...state, loading: true, error: null };

    case TYPES.TOGGLE_SCHEME_STATUS_SUCCESS:
      return { ...state, loading: false, schemeStatus: action.payload };

    case TYPES.TOGGLE_SCHEME_STATUS_FAILURE:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};
const updateschemeReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.UPDATE_SCHEME_LOADING:
      return { ...state, loading: true, error: null };

    case TYPES.UPDATE_SCHEME_SUCCESS:
      return {
        ...state,
        loading: false,
        success:true,
        error: null,
      };

    case TYPES.UPDATE_SCHEME_FAILURE:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};


export default FetchProgramReducer;
export {toggleSchemeReducer,  updateschemeReducer}
