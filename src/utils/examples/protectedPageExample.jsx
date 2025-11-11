// Example of how to protect a page using the permission system
"use client"
import React from 'react';
import { withPermission } from '@/utils/routeProtection';
import CreateProgramComponent from './CreateProgramComponent'; // Your existing component logic

// Wrap the component with permission check
const ProtectedCreateProgram = withPermission(
  CreateProgramComponent,
  '/admin/createProgram',
  '/admin/dashboard' // Redirect here if no permission
);

export default function CreateProgram() {
  return <ProtectedCreateProgram />;
}


import { usePermission } from '@/utils/routeProtection';

export default function CreateProgram() {
  const { hasAccess, userRole } = usePermission('/admin/createProgram');

  if (!hasAccess) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Access Denied</h2>
          <p className="text-gray-600">You don't have permission to create programs.</p>
          <p className="text-sm text-gray-500 mt-2">Current role: {userRole}</p>
        </div>
      </div>
    );
  }

  return <CreateProgramComponent />;
}
*/
