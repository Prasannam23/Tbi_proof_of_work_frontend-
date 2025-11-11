import { combineReducers } from 'redux'; // Import combineReducers to combine multiple reducers
import { configureStore } from '@reduxjs/toolkit'; // Import configureStore from Redux Toolkit
// Import your Admin detail reducer
import RefreshAcessTokenReducer from './Reducer/refreshAcessToken_Reducer';
import screeningQuestionReducer from './Reducer/FetchALl_Screening_Question_Reducer';
import createSchemeReducer from './Reducer/Create_Scheme_Reducer';
import getAdminDetailsReducer, {
  avatarReducer,
} from './Reducer/Get_Admin_Details_Reducer';
import {
  editAdminDetailsReducer,
  changePasswordReducer,
} from './Reducer/Get_Admin_Details_Reducer';
import FetchProgramReducer, {
  toggleSchemeReducer,
  updateschemeReducer,
} from './Reducer/fetch_Program_Reducer';
import { fetchRegistrationReducer } from './Reducer/Registration_Reducer';
import StartupReducer from './Reducer/StartupReducer';
import ManagerReducer from './Reducer/managerReducer';
import {
  addResourceReducer,
  addRoomReducer,
  fetchOfficeSpacesReducer,
  fetchResourcesReducer,
  removeOfficeSpaceReducer,
  updateResourceQuantityReducer,
} from './Reducer/Facility_Reducer';
import IncubationReducer from './Reducer/IncubationReducer';
import chatReducer from './Reducer/chatReducer';
import eventReducer from './Reducer/eventReducer';
import mentorReducer from './Reducer/mentorReduces';
import uploadImageReducer from './Reducer/reduceruploadimage';
import websiteReducer from './Reducer/websiteReducer';
import DashboardReducer from './Reducer/dashboardReducer';
import ProgramReducer from './Reducer/ProgramReducer';
import PanelReducer from './Reducer/panelReducer';
import EvaluationQuestionReducer from './Reducer/EvalutionQuestionReducer';

const rootReducer = combineReducers({
  token: RefreshAcessTokenReducer,
  screeningQuestion: screeningQuestionReducer,
  createScheme: createSchemeReducer,
  ProgramReducer,
  getAdminDetails: getAdminDetailsReducer,
  fetchProgram: FetchProgramReducer,
  ManagerReducer,
  DashboardReducer,
  PanelReducer,
  StartupReducer,
  IncubationReducer,
  fetchRegistration: fetchRegistrationReducer,
  editAdmin: editAdminDetailsReducer,
  changePassword: changePasswordReducer,
  EvaluationQuestionReducer,
  addResource: addResourceReducer,
  fetchResource: fetchResourcesReducer,
  updateResourceQuantity: updateResourceQuantityReducer,
  addRoom: addRoomReducer,
  fetchAllOfficeSpaces: fetchOfficeSpacesReducer,
  removeOffice: removeOfficeSpaceReducer,
  uploadAvatar: avatarReducer,
  toggleReg: toggleSchemeReducer,
  events: eventReducer,
  updateschemeReducer,
  chatReducer,
  mentorReducer,
  uploadImage: uploadImageReducer,
  websiteReducer,
});

const store = configureStore({
  reducer: rootReducer,
});
export default store;
