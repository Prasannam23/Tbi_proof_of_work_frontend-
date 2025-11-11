import TYPES from '../constant';
const initialState = {
    mentors: [],
    loading: false,
    error: null,
    searchResults: [],
  };
  
  const mentorReducer = (state = initialState, action) => {
    switch (action.type) {
      case TYPES.FETCH_MENTORS_LOADING:
      case TYPES.ADD_MENTOR_LOADING:
      case TYPES.SEARCH_FOUNDERS_LOADING:
      case TYPES.MAKE_FOUNDER_MENTOR_LOADING:
      case TYPES.DELETE_MENTOR_LOADING:
        return { ...state, loading: true, error: null };
  
      case TYPES.FETCH_MENTORS_SUCCESS:
        return { ...state, loading: false, mentors: action.payload.data };
  
      case TYPES.ADD_MENTOR_SUCCESS:
        return {
          ...state,
          loading: false,
          mentors: [...state.mentors, action.payload.data],
        };
        case TYPES.SEARCH_FOUNDERS_SUCCESS:
            return {
              ...state,
              loading: false,
              searchResults: action.payload,
            };
      
          case TYPES.MAKE_FOUNDER_MENTOR_SUCCESS:
            return {
              ...state,
              loading: false,
              promotedFounderId: action.payload,
            };
  
      case TYPES.DELETE_MENTOR_SUCCESS:
        return {
          ...state,
          loading: false,
          mentors: state.mentors.filter((m) => m.id !== action.payload),
        };
  
      case TYPES.FETCH_MENTORS_FAILURE:
      case TYPES.ADD_MENTOR_FAILURE:
      case TYPES.DELETE_MENTOR_FAILURE:
      case TYPES.SEARCH_FOUNDERS_FAILURE:
      case TYPES.MAKE_FOUNDER_MENTOR_FAILURE:
        return { ...state, loading: false, error: action.payload };
  
      default:
        return state;
    }
  };
  
  export default mentorReducer;
  