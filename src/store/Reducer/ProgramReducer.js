import TYPES from '../constant';
const initialState = {
  loading: false,
  programs: [],
  error: null,
  success: false,
};

const ProgramReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.FETCH_SCHEMES_LOADING:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case TYPES.FETCH_SCHEMES_SUCCESS:
      return {
        ...state,
        loading: false,
        programs: action.payload,
        success: true,
      };
    case TYPES.FETCH_SCHEMES_FAILURE:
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

export default ProgramReducer;
