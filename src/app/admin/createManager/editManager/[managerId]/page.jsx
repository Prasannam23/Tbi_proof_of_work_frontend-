'use client';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useDispatch, useSelector } from 'react-redux';
import { Building, ArrowUpRight } from 'lucide-react';
import {
  getManagerDetail,
  editManagerDetail,
  deleteManager,
} from '@/store/Action/managerAction';
import { useEffect, useState } from 'react';
import Spinner from '@/components/component/spinner';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { capitalize } from '@/utils/captalise';
import DeleteModal from '@/modals/deleteModal';
import { useRouter } from 'next/navigation';

export default function Page({ params }) {
  const dispatch = useDispatch();
  const router = useRouter();
  const [managerData, setManagerData] = useState({});
  const [isEditing, setIsEditing] = useState(false);

  const {managerData: data, loading, error, success} = useSelector(state => state.ManagerReducer);

  function handleDelete() {
    const managerId = params.managerId;
    dispatch(deleteManager(managerId, router));
    router.push('/admin/createManager');
  }

  useEffect(() => {
    if (data && data.id == params.managerId) {
      setManagerData(data);
    } else {
      dispatch(getManagerDetail({ managerId: params.managerId }));
    }
  }, [params.managerId, data]);

  const handleInputChange = e => {
    const { name, value } = e.target;
    setManagerData({ ...managerData, [name]: value });
  };

  const handleUpdate = () => {
    if (managerData.phone != '' && managerData.phone.length != 10) {
      toast.error('phone should be 10 num');
    } else {
      dispatch(editManagerDetail({ manager: managerData }));
      setIsEditing(false);
      router.push('/admin/createManager');
    }
  };

  const renderSchemes = () => {
    const { incubationSchemes, managingSchemes, managingInvestments } = managerData;

    if (
      (!incubationSchemes || incubationSchemes.length === 0) &&
      (!managingSchemes || managingSchemes.length === 0) &&
      (!managingInvestments || managingInvestments.length === 0)
    ) {
      return (
        <p className="text-sm text-gray-500">
          This manager is not associated with any schemes or investments.
        </p>
      );
    }

    return (
      <div className="space-y-4">
        {incubationSchemes?.length > 0 && (
          <div className="bg-white h-[250px] sm:h-[300px] overflow-y-auto mini-custom-scrollbar border border-gray-100 rounded-lg">
            <div className="sticky top-0 p-3 bg-white border-b border-gray-100 sm:p-4">
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4 text-blue-900 sm:h-5 sm:w-5" />
                <h3 className="text-sm font-semibold text-blue-900 sm:text-lg">
                  Incubation Schemes
                </h3>
              </div>
            </div>
            <div className="p-3 space-y-2 sm:p-4">
              {incubationSchemes.map((scheme, index) => (
                <Link
                  key={index}
                  href={`/admin/program/${scheme.id}`}
                  className="flex items-center justify-between p-2 transition-all border border-gray-100 rounded-md group bg-gray-50 sm:p-3 hover:border-blue-200 hover:bg-blue-50"
                >
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="flex items-center justify-center w-5 h-5 text-xs font-medium text-blue-900 bg-blue-100 rounded-full sm:h-6 sm:w-6">
                      {index + 1}
                    </span>
                    <span className="text-xs text-gray-700 truncate sm:text-sm group-hover:text-blue-900">
                      {capitalize(scheme.schemeName) || 'Unnamed Scheme'}
                    </span>
                  </div>
                  <ArrowUpRight className="flex-shrink-0 w-3 h-3 text-gray-400 transition-transform sm:h-4 sm:w-4 group-hover:text-blue-900" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {managingSchemes?.length > 0 && (
          <div className="bg-white h-[250px] sm:h-[300px] overflow-y-auto mini-custom-scrollbar border border-gray-100 rounded-lg">
            <div className="sticky top-0 p-3 bg-white border-b border-gray-100 sm:p-4">
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4 text-blue-900 sm:h-5 sm:w-5" />
                <h3 className="text-sm font-semibold text-blue-900 sm:text-lg">
                  Managing Schemes
                </h3>
              </div>
            </div>
            <div className="p-3 space-y-2 sm:p-4">
              {managingSchemes.map((scheme, index) => (
                <Link
                  key={index}
                  href={`/admin/program/${scheme.id}`}
                  className="flex items-center justify-between p-2 transition-all border border-gray-100 rounded-md group bg-gray-50 sm:p-3 hover:border-blue-200 hover:bg-blue-50"
                >
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="flex items-center justify-center w-5 h-5 text-xs font-medium text-blue-900 bg-blue-100 rounded-full sm:h-6 sm:w-6">
                      {index + 1}
                    </span>
                    <span className="text-xs text-gray-700 truncate sm:text-sm group-hover:text-blue-900">
                      {capitalize(scheme.schemeName) || 'Unnamed Scheme'}
                    </span>
                  </div>
                  <ArrowUpRight className="flex-shrink-0 w-3 h-3 text-gray-400 transition-transform sm:h-4 sm:w-4 group-hover:text-blue-900" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {managingInvestments?.length > 0 && (
          <div className="p-3 bg-white border border-gray-100 rounded-lg sm:p-4">
            <h3 className="text-sm sm:text-lg font-bold text-[#1E3A8A] mb-3">
              Managing Investments
            </h3>
            <ul className="space-y-1">
              {managingInvestments.map((investment, index) => (
                <li key={index} className="flex items-center gap-2 text-xs text-gray-700 sm:text-sm">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full flex-shrink-0"></span>
                  {investment.schemeName || 'Unnamed Investment'}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {loading && <Spinner />}
      
      <div className="min-h-screen p-2 bg-gray-50 sm:p-4">
        <div className="mx-auto overflow-hidden bg-white border border-gray-200 rounded-lg max-w-7xl">
          
          {/* Header */}
          <div className="px-4 py-4 bg-white border-b border-gray-200 sm:px-6 sm:py-6">
            <h1 className="text-lg sm:text-xl font-bold text-[#1E3A8A]">Manager Details</h1>
          </div>
          
          {/* Main Content */}
          <div className="flex flex-col lg:flex-row">
            
            {/* Left Section - Profile & Schemes */}
            <div className="w-full p-4 border-b border-gray-200 lg:w-1/3 lg:border-b-0 lg:border-r sm:p-6">
              
              {/* Profile Image */}
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <img
                    className="h-24 w-24 sm:h-32 sm:w-32 lg:h-40 lg:w-40 rounded-full border-4 border-[#1E3A8A] object-cover"
                    src={managerData.avatar || '/photo.svg'}
                    alt="Profile image"
                  />
                  <label
                    htmlFor="imageUpload"
                    className="absolute bottom-0 right-0 p-1 bg-white rounded-full shadow-lg cursor-pointer"
                  >
                    <Camera className="w-4 h-4 text-gray-700 sm:h-5 sm:w-5" />
                  </label>
                  <input
                    disabled
                    id="imageUpload"
                    type="file"
                    className="hidden"
                    accept="image/*"
                  />
                </div>
              </div>
              
              {/* Schemes */}
              <div className="mt-6">
                {renderSchemes()}
              </div>
            </div>
            
            {/* Right Section - Form Fields */}
            <div className="w-full p-4 lg:w-2/3 sm:p-6">
              
              {/* Form Fields Grid */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-6">
                
                {/* Editable Fields */}
                <div className="space-y-4 sm:space-y-6">
                  <div className="space-y-1.5">
                    <Label className="text-sm font-bold">First Name</Label>
                    <Input
                      name="firstName"
                      value={managerData.firstName || ''}
                      disabled={!isEditing}
                      onChange={handleInputChange}
                      placeholder="First Name"
                      className="w-full"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm font-bold">Last Name</Label>
                    <Input
                      name="lastName"
                      value={managerData.lastName || ''}
                      disabled={!isEditing}
                      onChange={handleInputChange}
                      placeholder="Last Name"
                      className="w-full"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm font-bold">Email</Label>
                    <Input
                      name="email"
                      value={managerData.email || ''}
                      disabled={!isEditing}
                      onChange={handleInputChange}
                      placeholder="Email"
                      className="w-full"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm font-bold">Phone</Label>
                    <Input
                      name="phone"
                      value={managerData.phone || ''}
                      disabled={!isEditing}
                      onChange={handleInputChange}
                      placeholder="Phone"
                      className="w-full"
                    />
                  </div>
                </div>
                
                {/* Non-Editable Fields */}
                <div className="space-y-4 sm:space-y-6">
                  <div className="space-y-1.5">
                    <Label className="text-sm font-bold">Manager Type</Label>
                    <Input
                      value={managerData.managertype || ''}
                      disabled
                      className="w-full"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm font-bold">Username</Label>
                    <Input
                      value={managerData.username || ''}
                      disabled
                      className="w-full"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm font-bold">National Code</Label>
                    <Input
                      value={managerData.nationalCode || ''}
                      disabled
                      className="w-full"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm font-bold">Created At</Label>
                    <Input
                      value={managerData.createdAt ? new Date(managerData.createdAt).toLocaleDateString() : ''}
                      disabled
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
              
              {/* Footer */}
              <div className="pt-6 mt-8 border-t border-gray-200">
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  
                  {/* Timestamps */}
                  <div className="space-y-1 text-xs text-gray-500 sm:text-sm">
                    <div>Created: {managerData.createdAt ? new Date(managerData.createdAt).toLocaleString() : ''}</div>
                    <div>Updated: {managerData.updatedAt ? new Date(managerData.updatedAt).toLocaleString() : ''}</div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex w-full gap-3 sm:w-auto">
                    {isEditing ? (
                      <>
                        <Button
                          variant="outline"
                          onClick={() => setIsEditing(false)}
                          className="flex-1 px-4 py-2 text-sm sm:flex-none"
                        >
                          Cancel
                        </Button>
                        <Button 
                          onClick={handleUpdate} 
                          className="flex-1 sm:flex-none px-4 py-2 bg-[#2B3674] text-sm"
                        >
                          Save
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button 
                          onClick={() => setIsEditing(true)} 
                          className="flex-1 px-4 py-2 text-sm sm:flex-none"
                        >
                          Edit
                        </Button>
                        <div className="flex-1 sm:flex-none">
                          <DeleteModal
                            title="Delete User"
                            bodyText="The selected manager will be permanently removed. Are you sure you want to proceed?"
                            onRemove={handleDelete}
                          />
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}