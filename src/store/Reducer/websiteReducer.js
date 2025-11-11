import TYPES from '../constant';

const initialState = {
  loading: false,
  error: null,
  equipments: [],
  incubatorTeam: [],
  seedCommitteeMembers: [],
  partnersData: [],
  startupProfiles: [],
  
};

const websiteReducer = (state = initialState, action) => {
  switch (action.type) {
    // Request Actions
    case TYPES.ADD_PROTO_TYPING_EQUIPMENT_REQUEST:
    case TYPES.FETCH_PROTO_EQUIPMENTS_REQUEST:
    case TYPES.FETCH_INCUBATOR_TEAM_REQUEST:
    case TYPES.ADD_INCUBATOR_TEAM_MEMBER_REQUEST:
    case TYPES.FETCH_SEED_COMMITTEE_REQUEST:
    case TYPES.ADD_SEED_MANAGEMENT_COMMITTEE_MEMBER_REQUEST:
    case TYPES.FETCH_PARTNERS_REQUEST:
    case TYPES.ADD_PARTNER_REQUEST:
    case TYPES.FETCH_PORTFOLIO_STARTUPS_REQUEST: 
    case TYPES.ADD_PORTFOLIO_STARTUP_REQUEST:    
    case TYPES.DELETE_PORTFOLIO_STARTUP_REQUEST: 
      return {
        ...state,
        loading: true,
        error: null,
      };

   
    case TYPES.FETCH_PROTO_EQUIPMENTS_SUCCESS:
      return {
        ...state,
        loading: false,
        equipments: action.payload,
        error: null,
      };
    case TYPES.ADD_PROTO_TYPING_EQUIPMENT_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        equipments: [...state.equipments, action.payload],
      };
    case TYPES.ADD_INCUBATOR_TEAM_MEMBER_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        incubatorTeam: [...state.incubatorTeam, action.payload],
      };
    case TYPES.DELETE_PROTO_TYPING_EQUIPMENT_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        equipments: state.equipments.filter(
          equipment => equipment?.id !== action.payload,
        ),
      };
    case TYPES.DELETE_INCUBATOR_TEAM_MEMBER_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        incubatorTeam: state.incubatorTeam.filter(
          member => member?.id !== action.payload,
        ),
      };
    case TYPES.FETCH_INCUBATOR_TEAM_SUCCESS:
      return {
        ...state,
        loading: false,
        incubatorTeam: action.payload,
      };
    case TYPES.FETCH_SEED_COMMITTEE_SUCCESS:
      return {
        ...state,
        loading: false,
        seedCommitteeMembers: action.payload,
      };
    case TYPES.ADD_SEED_MANAGEMENT_COMMITTEE_MEMBER_SUCCESS:
      return {
        ...state,
        loading: false,
        seedCommitteeMembers: [...state.seedCommitteeMembers, action.payload],
      };
    case TYPES.DELETE_SEED_MANAGEMENT_COMMITTEE_MEMBER_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        seedCommitteeMembers: state.seedCommitteeMembers.filter(
          member => member?.id !== action.payload,
        ),
      };
    case TYPES.FETCH_PARTNERS_SUCCESS:
      return {
        ...state,
        loading: false,
        partnersData: action.payload,
        error: null,
      };
    case TYPES.ADD_PARTNER_SUCCESS:
      return {
        ...state,
        loading: false,
        partnersData: [...state.partnersData, action.payload],
        error: null,
      };
    case TYPES.DELETE_PARTNER_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        partnersData: state.partnersData.filter(
          partner => partner?.id !== action.payload,
        ),
      };
    case TYPES.FETCH_PORTFOLIO_STARTUPS_SUCCESS: 
      return {
        ...state,
        loading: false,
        startupProfiles: action.payload,
        error: null,
      };
    case TYPES.ADD_PORTFOLIO_STARTUP_SUCCESS:
      return {
        ...state,
        loading: false,
        startupProfiles: [...state.startupProfiles, action.payload],
        error: null,
      };
    case TYPES.DELETE_PORTFOLIO_STARTUP_SUCCESS: 
      return {
        ...state,
        loading: false,
        error: null,
        startupProfiles: state.startupProfiles.filter(
          startup => startup?.id !== action.payload,
        ),
      };

    
    case TYPES.FETCH_PARTNERS_FAILURE:
    case TYPES.FETCH_INCUBATOR_TEAM_FAILURE:
    case TYPES.FETCH_PROTO_EQUIPMENTS_FAILURE:
    case TYPES.ADD_PROTO_TYPING_EQUIPMENT_FAILURE:
    case TYPES.ADD_INCUBATOR_TEAM_MEMBER_FAILURE:
    case TYPES.FETCH_SEED_COMMITTEE_FAILURE:
    case TYPES.ADD_SEED_MANAGEMENT_COMMITTEE_MEMBER_FAILURE:
    case TYPES.ADD_PARTNER_FAILURE:
    case TYPES.FETCH_PORTFOLIO_STARTUPS_FAILURE: 
    case TYPES.ADD_PORTFOLIO_STARTUP_FAILURE:    
    case TYPES.DELETE_PORTFOLIO_STARTUP_FAILURE: 
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
};

export default websiteReducer;
