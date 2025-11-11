import TYPES from '../constant';
const initialState = {
    loading: false,
    success: false,
    error: null,
    resources:null,
    officeSpaces:null,
  };
  
  const addResourceReducer = (state = initialState, action) => {
    switch (action.type) {
      case TYPES.ADD_RESOURCE_LOADING:
        return { ...state, loading: true, success: false, error: null };
  
      case TYPES.ADD_RESOURCE_SUCCESS:
        return { ...state, loading: false, success: true, error: null };
  
      case TYPES.ADD_RESOURCE_FAILURE:
        return { ...state, loading: false, success: false, error: action.payload };
  
      default:
        return state;
    }
  };

  const fetchResourcesReducer = (state = initialState, action) => {
    switch (action.type) {
      case TYPES.FETCH_RESOURCES_LOADING:
        return { ...state, loading: true, error: null };
  
      case TYPES.FETCH_RESOURCES_SUCCESS:
        return { ...state, loading: false, resources: action.payload, error: null };
  
      case TYPES.FETCH_RESOURCES_FAILURE:
        return { ...state, loading: false, resources: [], error: action.payload };
  
      default:
        return state;
    }
  };
  const updateResourceQuantityReducer = (state = initialState, action) => {
    switch (action.type) {
      case TYPES.UPDATE_RESOURCE_QUANTITY_LOADING:
        return { ...state, loading: true, success: false, error: null };
  
      case TYPES.UPDATE_RESOURCE_QUANTITY_SUCCESS:
        return { ...state, loading: false, success: true, error: null };
  
      case TYPES.UPDATE_RESOURCE_QUANTITY_FAILURE:
        return { ...state, loading: false, success: false, error: action.payload };
  
      default:
        return state;
    }
  };
  const addRoomReducer = (state = initialState, action) => {
    switch (action.type) {
      case TYPES.ADD_ROOM_LOADING:
        return { ...state, loading: true, success: false, error: null };
  
      case TYPES.ADD_ROOM_SUCCESS:
        return { ...state, loading: false, success: true, error: null };
  
      case TYPES.ADD_ROOM_FAILURE:
        return { ...state, loading: false, success: false, error: action.payload };
  
      default:
        return state;
    }
  };
  const fetchOfficeSpacesReducer = (state = initialState, action) => {
    switch (action.type) {
      case TYPES.FETCH_OFFICE_SPACES_LOADING:
        return { ...state, loading: true, error: null };
  
      case TYPES.FETCH_OFFICE_SPACES_SUCCESS:
        return { ...state, loading: false, officeSpaces: action.payload, error: null };
  
      case TYPES.FETCH_OFFICE_SPACES_FAILURE:
        return { ...state, loading: false, officeSpaces: [], error: action.payload };
  
      default:
        return state;
    }
  };
  const removeOfficeSpaceReducer = (state = initialState, action) => {
    switch (action.type) {
      case TYPES.REMOVE_OFFICE_SPACE_LOADING:
        return { ...state, loading: true, success: false, error: null };
  
      case TYPES.REMOVE_OFFICE_SPACE_SUCCESS:
        return { ...state, loading: false, success: true, error: null };
  
      case TYPES.REMOVE_OFFICE_SPACE_FAILURE:
        return { ...state, loading: false, success: false, error: action.payload };
  
      default:
        return state;
    }
  };
  
  
  export {addResourceReducer , fetchResourcesReducer ,updateResourceQuantityReducer ,addRoomReducer , fetchOfficeSpacesReducer , removeOfficeSpaceReducer};