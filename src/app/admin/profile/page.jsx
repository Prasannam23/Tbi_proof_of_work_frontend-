'use client';
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAdminDetails, updateAdminProfile, changePassword } from '@/store/Action/getAdminDetailAction';
import { sha256 } from 'js-sha256';
import { Card } from '@/components/ui/card';
import AvatarUploader from '@/components/Avatar/uploadAvtar';
import toast from 'react-hot-toast';
import Spinner from '@/components/component/spinner';
import EditProfile from '@/components/profile/EditProfile';
import PasswordSecurity from '@/components/profile/PasswordSecurity';

export default function Profile() {
  const dispatch = useDispatch();
  const { success, data, error } = useSelector(state => state.getAdminDetails);
  const [showProfile, setShowProfile] = useState(true);
  const [profileImage, setProfileImage] = useState('/photo.svg');

  const [profileDetails, setProfileDetails] = useState({
    id: 6,
    firstName: "",
    lastName: '',
    nationalCode: null,
    DOB: null,
    educationLevel: null,
    email: '',
    phone: null,
    Country: null,
    City: null,
    role: '',
    username: '',
    avatar: null,
  });
  const [passwordDetails, setPasswordDetails] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [isProfileModified, setIsProfileModified] = useState(false);

  const countryCodes = [
    { code: '+91', country: 'India' },
    { code: '+1', country: 'United States' },
    { code: '+44', country: 'United Kingdom' },
    { code: '+86', country: 'China' },
    { code: '+81', country: 'Japan' },
    { code: '+49', country: 'Germany' },
    { code: '+33', country: 'France' },
    { code: '+61', country: 'Australia' },
    { code: '+7', country: 'Russia' },
    { code: '+55', country: 'Brazil' },
  ];

  useEffect(() => {
    dispatch(getAdminDetails());
  }, [dispatch]);

  useEffect(() => {
    if (success && data) {
      setProfileDetails({
        id: data?.id || "",
        firstName: data.firstName || '',
        lastName: data.lastName || '',
        nationalCode: data.nationalCode || '',
        DOB: data?.DOB || '',
        educationLevel: data.educationLevel || '',
        email: data.email || '',
        phone: data.phone || '',
        Country: data?.Country || '',
        City: data?.City || '',
      });
      setProfileImage(data.avatar || '/photo.svg');
    }
  }, [success, data]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileDetails({ ...profileDetails, [name]: value });
    setIsProfileModified(true);
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordDetails({ ...passwordDetails, [name]: value });
  };

  const handleProfileSave = () => {
    dispatch(updateAdminProfile(profileDetails));
    setIsProfileModified(false);
  };

  const handlePasswordSave = async () => {
    if (passwordDetails.newPassword !== passwordDetails.confirmPassword) {
      toast.error('New password and confirm password do not match!');
      return;
    }

    const hashedCurrentPassword = sha256(passwordDetails.currentPassword);
    const hashedNewPassword = sha256(passwordDetails.newPassword);

    dispatch(changePassword(hashedCurrentPassword, hashedNewPassword, profileDetails.username));
  };

  const renderContent = () => {
    switch (showProfile) {
      case true:
        return (
          <EditProfile
            profileDetails={profileDetails}
            handleInputChange={handleInputChange}
            handleProfileSave={handleProfileSave}
            isProfileModified={isProfileModified}
            countryCodes={countryCodes}
            setProfileDetails={setProfileDetails}
          />
        );
      case false:
        return (
          <PasswordSecurity
            passwordDetails={passwordDetails}
            handlePasswordChange={handlePasswordChange}
            handlePasswordSave={handlePasswordSave}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      {success ? (
        <Card className="mx-auto my-4 w-full max-w-6xl flex flex-col lg:flex-row shadow-lg border rounded-lg">
          <div className="flex flex-col items-center p-4 lg:p-6 bg-gray-50 lg:w-1/4 border-b lg:border-b-0 lg:border-r">
            <AvatarUploader currentAvatar={profileImage} />
            <div className="flex flex-col sm:flex-row lg:flex-col gap-2 mt-4 w-full">
              <Button
                className={`w-full justify-center lg:justify-start text-center lg:text-left p-2 rounded-md font-bold ${showProfile ? 'bg-blue-900 text-white' : 'bg-transparent text-gray-700 hover:bg-blue-800 hover:text-white'}`}
                onClick={() => setShowProfile(true)}
              >
                Edit Profile
              </Button>
              <Button
                className={`w-full justify-center lg:justify-start text-center lg:text-left p-2 rounded-md font-bold ${!showProfile ? 'bg-blue-900 text-white' : 'bg-transparent text-gray-700 hover:bg-blue-800 hover:text-white'}`}
                onClick={() => setShowProfile(false)}
              >
                Password & Security
              </Button>
            </div>
          </div>

          <div className="p-4 lg:p-6 lg:w-3/4">
            {renderContent()}
          </div>
        </Card>
      ) : (
        <div className="flex justify-center items-center h-screen">
          <Spinner />
        </div>
      )}
    </>
  );
}
