import TYPES from "../constant";

const initialState = {

  newReg: { data: [], pagination: {} },
  inReview: { data: [], pagination: {} },
  reviewed: { data: [], pagination: {} },
  underEvalution: { data: [], pagination: {} },
  evaluated: { data: [], pagination: {} },
  evaluated_docs_requested: { data: [], pagination: {} },
  evaluated_docs_received: { data: [], pagination: {} },
  verified: { data: [], pagination: {} },
  onboarded: { data: [], pagination: {} },
  rejected :{ data: [], pagination: {} },
  schemeId :null,
  filterStatus:null,
  loading: false,
  error: null,
  success:false,

};

const fetchRegistrationReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.FETCH_REGISTRATION_LOADING:
      return {
        ...state,
        loading: true,
        error: null,
        success:false,
      };

    case TYPES.FETCH_REGISTRATION_SUCCESS: {
      const { filterStatus, registrations, pagination ,schemeId } = action.payload;
     

      let key;
      switch (filterStatus) {
        case 0:
          key = "newReg";
          break;
        case 1:
          key = "inReview-changes-requested";
          break;
        case 2:
          key = "inReview-changes-recieved"
          break;
        case 3:
          key = "reviewed";
          break;
        case 4:
          key = "underEvalution";
          break;
        case 5:
          key = "evaluated";
          break;
          case 6:
            key = "evaluated_docs_requested";
            break;
          case 7:
            key = "evaluated_docs_received";
            break;
          case 8:
            key = "verified"
            break;
          case 9:
            key = "onboarded";
            break;
          case 10:
            key = "rejected";
            break;
        default:
          return state;
      }

      return {
        ...state,
        success:true,
        schemeId:schemeId,
        filterStatus:filterStatus,
        [key]: {
          data: registrations,
          pagination: pagination,
        },
        loading: false,
      };
    }

    case TYPES.FETCH_REGISTRATION_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
};

export  {fetchRegistrationReducer}
