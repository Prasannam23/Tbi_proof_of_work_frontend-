import TYPES from '../constant';
const initialState = {
  loading: false,
  data: null,
  error: null,
  success: false,
  avatarUrl:null,
};

const getAdminDetailsReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.Admin_Detail:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case TYPES.Admin_Detail_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload,
        success: true,
      };
    case TYPES.Admin_Detail_FAILURE:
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
const editAdminDetailsReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.Edit_Admin_Detail:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case TYPES.Edit_Admin_Detail_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload,
        success: true,
      };
    case TYPES.Edit_Admin_Detail_FAILURE:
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
 const changePasswordReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.Change_Password:
      return {
        ...state,
        loading: true,
        success: false,
        error: null,
      };
    case TYPES.Change_Password_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
        error: null,
      };
    case TYPES.Change_Password_FAILURE:
      return {
        ...state,
        loading: false,
        success: false,
        error: action.payload,
      };
    default:
      return state;
  }
};
const avatarReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.UPLOAD_AVATAR_LOADING:
      return { ...state, loading: true, error: null };

    case TYPES.UPLOAD_AVATAR_SUCCESS:
      return { ...state, loading: false, avatarUrl: action.payload, error: null };

    case TYPES.UPLOAD_AVATAR_FAILURE:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};

 export {editAdminDetailsReducer ,changePasswordReducer ,avatarReducer}

export default getAdminDetailsReducer;
