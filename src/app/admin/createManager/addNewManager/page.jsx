'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import { addManager } from '@/store/Action/managerAction';
import Spinner from '@/components/component/spinner';
import {
  Select,
  SelectItem,
  SelectTrigger,
  SelectContent,
  SelectValue,
} from '@/components/ui/select';
import { useRouter } from 'next/navigation';

export default function Page({ params }) {
  const router = useRouter();
  const dispatch = useDispatch();
  const { loading, success } = useSelector(state => state.ManagerReducer);
  const [managerData, setManagerData] = useState({
    firstName: '',
    lastName: '',
    nationalCode: '',
    DOB: '',
    Country: '',
    educationLevel: '',
    City: '',
    username: '',
    managertype: '',
    email: '',
    phone: '',
    address: '',
    avatar: '',
  });

  const handleInputChange = e => {
    const { name, value } = e.target;
    setManagerData({ ...managerData, [name]: value });
  };

  const handleManagerTypeChange = value => {
    setManagerData({ ...managerData, managertype: value });
  };

  const handleSubmit = () => {
    const { firstName, email, managertype, phone } = managerData;

    if (!firstName) {
      return toast.error('First Name is required');
    }
    if (!email) {
      return toast.error('Email is required');
    }
    if (!managertype) {
      return toast.error('Manager Type is required');
    }
    if (phone !== '' && phone.length !== 10) {
      return toast.error('Phone number should be 10 digits');
    }
    dispatch(addManager({ manager: managerData }));
    router.push('/admin/createManager');
  };

  useEffect(() => {
    if (success) {
      setManagerData({
        firstName: '',
        lastName: '',
        nationalCode: '',
        DOB: '',
        Country: '',
        educationLevel: '',
        City: '',
        username: '',
        managertype: '',
        email: '',
        phone: '',
        address: '',
        avatar: '',
      });
    }
  }, [success]);

  return (
    <>
      {loading && <Spinner />}
      
      {/* Main Container */}
      <div className="min-h-screen p-2 bg-gray-50 sm:p-4 lg:p-6">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="mb-4 sm:mb-6 lg:mb-8">
            <h1 className="text-xl font-bold text-gray-900 sm:text-2xl lg:text-3xl">
              Add New Manager
            </h1>
            <p className="mt-1 text-sm text-gray-600 sm:text-base">
              Create a new manager profile with required information
            </p>
          </div>
          
          {/* Form Card */}
          <div className="overflow-hidden bg-white border border-gray-200 rounded-lg shadow-lg">
            
            {/* Form Content */}
            <div className="p-4 sm:p-6 lg:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
                
                {/* Avatar Section */}
                <div className="flex flex-col items-center order-1 w-full lg:items-start lg:w-1/4 lg:order-none">
                  <div className="mb-4 lg:mb-6">
                    <h3 className="mb-2 text-base font-semibold text-gray-900 sm:text-lg">
                      Profile Picture
                    </h3>
                    <p className="text-xs text-gray-500 sm:text-sm">
                      Upload manager's profile photo
                    </p>
                  </div>
                  
                  <div className="relative group">
                    <div className="w-24 h-24 overflow-hidden bg-gray-100 border-4 border-blue-900 rounded-full shadow-lg sm:w-32 sm:h-32 lg:w-40 lg:h-40">
                      <img
                        className="object-cover w-full h-full"
                        src={managerData.avatar || '/photo.svg'}
                        alt="Profile preview"
                      />
                    </div>
                    
                    <label
                      htmlFor="imageUpload"
                      className="absolute bottom-0 right-0 p-1.5 sm:p-2 bg-white rounded-full shadow-md cursor-pointer hover:bg-gray-50 transition-colors group-hover:shadow-lg"
                      aria-label="Upload profile image"
                    >
                      <Camera className="w-4 h-4 text-gray-700 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                    </label>
                    
                    <input
                      id="imageUpload"
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={e =>
                        setManagerData({
                          ...managerData,
                          avatar: URL.createObjectURL(e.target.files[0]),
                        })
                      }
                    />
                  </div>
                </div>
                
                {/* Form Fields Section */}
                <div className="flex-1 order-2 lg:order-none">
                  
                  {/* Required Fields Header */}
                  <div className="mb-6">
                    <h3 className="mb-1 text-base font-semibold text-gray-900 sm:text-lg">
                      Manager Information
                    </h3>
                    <p className="text-xs text-gray-500 sm:text-sm">
                      * indicates required fields
                    </p>
                  </div>
                  
                  {/* Form Grid */}
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-6">
                    
                    {/* First Name - Required */}
                    <div className="space-y-1.5">
                      <Label className="text-sm font-semibold text-gray-700">
                        First Name *
                      </Label>
                      <Input
                        name="firstName"
                        value={managerData.firstName}
                        onChange={handleInputChange}
                        placeholder="Enter first name"
                        required
                        className="w-full h-10 sm:h-11"
                      />
                    </div>
                    
                    {/* Last Name */}
                    <div className="space-y-1.5">
                      <Label className="text-sm font-semibold text-gray-700">
                        Last Name
                      </Label>
                      <Input
                        name="lastName"
                        value={managerData.lastName}
                        onChange={handleInputChange}
                        placeholder="Enter last name"
                        className="w-full h-10 sm:h-11"
                      />
                    </div>
                    
                    {/* Email - Required */}
                    <div className="space-y-1.5">
                      <Label className="text-sm font-semibold text-gray-700">
                        Email *
                      </Label>
                      <Input
                        name="email"
                        type="email"
                        value={managerData.email}
                        onChange={handleInputChange}
                        placeholder="Enter email address"
                        required
                        className="w-full h-10 sm:h-11"
                      />
                    </div>
                    
                    {/* Phone */}
                    <div className="space-y-1.5">
                      <Label className="text-sm font-semibold text-gray-700">
                        Phone
                      </Label>
                      <Input
                        name="phone"
                        type="tel"
                        value={managerData.phone}
                        onChange={handleInputChange}
                        placeholder="Enter 10-digit phone number"
                        className="w-full h-10 sm:h-11"
                        maxLength={10}
                      />
                    </div>
                    
                    {/* Manager Type - Required */}
                    <div className="space-y-1.5">
                      <Label className="text-sm font-semibold text-gray-700">
                        Manager Type *
                      </Label>
                      <Select
                        onValueChange={handleManagerTypeChange}
                        value={managerData.managertype}
                      >
                        <SelectTrigger className="w-full h-10 sm:h-11">
                          <SelectValue placeholder="Select manager type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="program_manager">
                            Program Manager
                          </SelectItem>
                          <SelectItem value="incubation_manager">
                            Incubation Manager
                          </SelectItem>
                          <SelectItem value="investment_manager">
                            Investment Manager
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    {/* Username */}
                    <div className="space-y-1.5">
                      <Label className="text-sm font-semibold text-gray-700">
                        Username
                      </Label>
                      <Input
                        name="username"
                        value={managerData.username}
                        onChange={handleInputChange}
                        placeholder="Enter username"
                        className="w-full h-10 sm:h-11"
                      />
                    </div>
                    
                    {/* Date of Birth */}
                    <div className="space-y-1.5">
                      <Label className="text-sm font-semibold text-gray-700">
                        Date of Birth
                      </Label>
                      <Input
                        name="DOB"
                        type="date"
                        value={managerData.DOB}
                        onChange={handleInputChange}
                        className="w-full h-10 sm:h-11"
                      />
                    </div>
                    
                    {/* National Code */}
                    <div className="space-y-1.5">
                      <Label className="text-sm font-semibold text-gray-700">
                        National Code
                      </Label>
                      <Input
                        name="nationalCode"
                        value={managerData.nationalCode}
                        onChange={handleInputChange}
                        placeholder="Enter national code"
                        className="w-full h-10 sm:h-11"
                      />
                    </div>
                    
                    {/* Country */}
                    <div className="space-y-1.5">
                      <Label className="text-sm font-semibold text-gray-700">
                        Country
                      </Label>
                      <Input
                        name="Country"
                        value={managerData.Country}
                        onChange={handleInputChange}
                        placeholder="Enter country"
                        className="w-full h-10 sm:h-11"
                      />
                    </div>
                    
                    {/* City */}
                    <div className="space-y-1.5">
                      <Label className="text-sm font-semibold text-gray-700">
                        City
                      </Label>
                      <Input
                        name="City"
                        value={managerData.City}
                        onChange={handleInputChange}
                        placeholder="Enter city"
                        className="w-full h-10 sm:h-11"
                      />
                    </div>
                    
                    {/* Education Level */}
                    <div className="space-y-1.5">
                      <Label className="text-sm font-semibold text-gray-700">
                        Education Level
                      </Label>
                      <Input
                        name="educationLevel"
                        value={managerData.educationLevel}
                        onChange={handleInputChange}
                        placeholder="Enter education level"
                        className="w-full h-10 sm:h-11"
                      />
                    </div>
                    
                    {/* Address - Full Width */}
                    <div className="space-y-1.5 md:col-span-2">
                      <Label className="text-sm font-semibold text-gray-700">
                        Address
                      </Label>
                      <Input
                        name="address"
                        value={managerData.address}
                        onChange={handleInputChange}
                        placeholder="Enter full address"
                        className="w-full h-10 sm:h-11"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Footer with Submit Button */}
            <div className="px-4 py-4 border-t border-gray-200 bg-gray-50 sm:px-6 lg:px-8">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                
                {/* Info Text */}
                <div className="text-xs text-gray-500 sm:text-sm">
                  Please ensure all required fields are filled correctly before submitting.
                </div>
                
                {/* Submit Button */}
                <Button
                  onClick={handleSubmit}
                  className="w-full sm:w-auto px-6 sm:px-8 py-2.5 sm:py-3 text-sm sm:text-base font-medium bg-blue-600 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200"
                >
                  Create Manager
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}