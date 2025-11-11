import store from '@/store/store';
import { PERMISSIONS } from './permissions';

export const isUserAuthorized = (route) => {
  const state = store.getState();
  const role = state?.getAdminDetails?.data?.role;
  if (!role) {
    return false;
  }
  const checkProgram = route||"".includes('program');
  if (checkProgram) {
  } else {
    if (PERMISSIONS?.[route]?.includes(role)) {
      return true;
    }
  }
};
