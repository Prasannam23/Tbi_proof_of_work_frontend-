import TYPES from '../constant';

const initialState = {
  loading: false,
  newNotification:null,
  sendMessageSuccess:false,
  success:true,
  error: null,
};

const chatReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.FETCH_CHAT_USERS_LOADING:
    case TYPES.FETCH_MESSAGES_LOADING:
      return { ...state, loading: true, error: null };

    case TYPES.FETCH_CHAT_USERS_SUCCESS:
      return {
        ...state,
        loading: false,
        chatUsers: action.payload.users,
        chatToken: action.payload.chatToken,
      };

    case TYPES.FETCH_MESSAGES_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
        messages: action.payload.messages || [],
        allMsgFlag:
          action.payload.pagination.paramTotalCount <=
          state.messages.length + (action.payload.messages?.length || 0)
            ? 1
            : 0, 
        currPage: action.payload.pagination.currentPage,
      };

    case TYPES.SET_ACTIVE_USER:
      
      return {
        ...state,
        messages: [], 
        allMsgFlag: 0, 
        currPage: 0, 
      };

    case TYPES.FETCH_CHAT_USERS_FAILURE:
    case TYPES.FETCH_MESSAGES_FAILURE:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};

export default chatReducer;