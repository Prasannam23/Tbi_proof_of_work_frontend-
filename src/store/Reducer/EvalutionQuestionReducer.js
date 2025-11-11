import TYPES from '../constant';

const initialState = {
  loading: false,
  question: [],
  error: null,
  success: false,
};

const EvaluationQuestionReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.FETCH_EVALUATION_QUESTION_LOADING:
    case TYPES.ADD_EVALUATION_QUESTION_LOADING:
    case TYPES.REMOVE_EVALUATION_QUESTION_LOADING:
      return {
        ...state,
        loading: true,
        error: null,
        success: false,
      };

    case TYPES.FETCH_EVALUATION_QUESTION_SUCCESS:
      return {
        ...state,
        loading: false,
        question: action.payload,
        error: null,
        success: true,
      };
    case TYPES.ADD_EVALUATION_QUESTION_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        success: true,
      };
    case TYPES.REMOVE_EVALUATION_QUESTION_SUCCESS:
      return {
        ...state,
        loading: false,
        question: state.question.filter(q => !action.payload.includes(q.id)),
        error: null,
        success: true,
      };
    case TYPES.FETCH_EVALUATION_QUESTION_FAILURE:
    case TYPES.ADD_EVALUATION_QUESTION_FAILURE:
    case TYPES.REMOVE_EVALUATION_QUESTION_FAILURE:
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

export default EvaluationQuestionReducer;
