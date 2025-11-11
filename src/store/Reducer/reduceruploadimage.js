import TYPES from '../constant';

const initialState = {
  loading: false,
  imageData: null,
  error: null,
};

const uploadImageReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.UPLOAD_IMAGE_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
        imageData: null,
      };

    case TYPES.UPLOAD_IMAGE_SUCCESS:
      return {
        ...state,
        loading: false,
        imageData: action.payload,
        error: null,
      };

    case TYPES.UPLOAD_IMAGE_FAILURE:
      return {
        ...state,
        loading: false,
        imageData: null,
        error: action.payload,
      };

    default:
      return state;
  }
};

export default uploadImageReducer;
