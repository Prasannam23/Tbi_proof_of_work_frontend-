import { PERMISSIONS } from './permissions';

export const hasPermission = (userRole, route) => {
  if (!userRole || !route) {
    return false;
  }

 
  const cleanRoute = route.startsWith('/admin/') ? route.replace('/admin/', '') : route;
  
  
  const allowedRoles = PERMISSIONS[cleanRoute];
  
  if (!allowedRoles) {
    
    return false;
  }
  

  return allowedRoles.includes(userRole);
};


export const filterSidebarItems = (items, userRole) => {
  return items.filter(item => {
  
    if (!hasPermission(userRole, item.link)) {
      return false;
    }
    

    if (item.subItems && item.subItems.length > 0) {
      item.subItems = item.subItems.filter(subItem => 
        hasPermission(userRole, subItem.link)
      );
    }
    
    return true;
  });
};


export const hasSubItemAccess = (subItems, userRole) => {
  if (!subItems || subItems.length === 0) {
    return false;
  }
  
  return subItems.some(subItem => hasPermission(userRole, subItem.link));
};
