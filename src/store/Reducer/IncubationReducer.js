import TYPES from '../constant';

const initialState = {
  loading: false,
  resourceRequests: [],
  error: null,
  incubatedStartup: [],
  unallocatedStartups: [],
  unallocatedOfficeSpaces: [],
  officeSpaces: [],
  incubatedStartups: [],
  fetchStartupsLoading: false,
  pagination: {
    itemsPerPage: 5,
    currentPage: 1,
    totalItems: 0,
  },
};

const IncubationReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.FETCH_RESOURCE_REQUESTS_LOADING:
    case TYPES.FETCH_INCUBATED_STARTUP_LOADING:
    case TYPES.APPROVE_RESOURCE_LOADING:
    case TYPES.REJECT_RESOURCE_REQUEST_LOADING:
    case TYPES.FETCH_UNALLOCATED_STARTUPS_LOADING:
    case TYPES.FETCH_UNALLOCATED_OFFICE_SPACES_LOADING:
    case TYPES.ALLOCATE_OFFICE_SPACE_LOADING:
    case TYPES.DEALLOCATE_OFFICE_SPACE_LOADING:
    case TYPES.REQUEST_DOC_LOADING:
    case TYPES.APPROVE_REJECT_DOC_LOADING:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case TYPES.FETCH_INCUBATED_STARTUPS:
      return {
        ...state,
        fetchStartupsLoading: true,
        error: null,
      };
    case TYPES.FETCH_RESOURCE_REQUESTS_SUCCESS:
      return {
        ...state,
        loading: false,
        resourceRequests: action.payload,
        error: null,
      };
    case TYPES.FETCH_INCUBATED_STARTUP_SUCCESS:
      return {
        ...state,
        loading: false,
        incubatedStartup: action.payload,
        error: null,
        success: true,
      };
    case TYPES.APPROVE_RESOURCE_SUCCESS:
      return {
        ...state,
        loading: false,
        approvedResource: action.payload,
        error: null,
      };
    case TYPES.REJECT_RESOURCE_REQUEST_SUCCESS:
      return {
        ...state,
        loading: false,
        rejectedResource: action.payload,
        error: null,
      };
    case TYPES.FETCH_UNALLOCATED_STARTUPS_SUCCESS:
      return {
        ...state,
        loading: false,
        unallocatedStartups: action.payload,
        error: null,
      };
    case TYPES.FETCH_UNALLOCATED_OFFICE_SPACES_SUCCESS:
      return {
        ...state,
        loading: false,
        unallocatedOfficeSpaces: action.payload,
        error: null,
      };
    case TYPES.ALLOCATE_OFFICE_SPACE_SUCCESS:
    case TYPES.DEALLOCATE_OFFICE_SPACE_SUCCESS:
      return {
        ...state,
        loading: false,
        officeSpaces: action.payload,
        error: null,
      };
    case TYPES.REQUEST_DOC_SUCCESS:
    case TYPES.APPROVE_REJECT_DOC_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
        error: null,
      };
    case TYPES.FETCH_INCUBATED_STARTUPS_SUCCESS:
      return {
        ...state,
        fetchStartupsLoading: false,
        incubatedStartups: action.payload.startups,
        pagination: {
          itemsPerPage: action.payload.pagination.itemsPerPage,
          currentPage: action.payload.pagination.currentPage,
          totalItems: action.payload.pagination.overallCount,
        },
      };
    case TYPES.FETCH_RESOURCE_REQUESTS_FAILURE:
    case TYPES.FETCH_INCUBATED_STARTUP_FAILURE:
    case TYPES.APPROVE_RESOURCE_FAILURE:
    case TYPES.REJECT_RESOURCE_REQUEST_FAILURE:
    case TYPES.FETCH_UNALLOCATED_STARTUPS_FAILURE:
    case TYPES.FETCH_UNALLOCATED_OFFICE_SPACES_FAILURE:
    case TYPES.ALLOCATE_OFFICE_SPACE_FAILURE:
    case TYPES.DEALLOCATE_OFFICE_SPACE_FAILURE:
    case TYPES.REQUEST_DOC_FAILURE:
    case TYPES.APPROVE_REJECT_DOC_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case TYPES.FETCH_INCUBATED_STARTUPS_FAILURE:
      return {
        ...state,
        fetchStartupsLoading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};
export default IncubationReducer