import TYPES from '../constant';

const initialState = {
  loading: false,
  error: null,
  success: false,
};

const deletePortfolioStartupReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.DELETE_PORTFOLIO_STARTUP_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
        success: false,
      };
    case TYPES.DELETE_PORTFOLIO_STARTUP_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
      };
    case TYPES.DELETE_PORTFOLIO_STARTUP_FAILURE:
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

export default deletePortfolioStartupReducer;
