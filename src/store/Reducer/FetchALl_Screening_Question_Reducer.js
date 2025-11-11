import TYPES from '../constant';
const initialState = {
  loading: false,
  data: null,
  error: null,
  success: false,
};

const screeningQuestionReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.FetchALl_Screening_Question:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case TYPES.FetchALl_Screening_Question_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload,
        success: true,
      };
    case TYPES.FetchALl_Screening_Question_FAILURE:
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

export default screeningQuestionReducer;
