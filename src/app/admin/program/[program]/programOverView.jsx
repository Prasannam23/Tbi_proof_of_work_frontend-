import React, { useRef, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Camera, NotepadText } from 'lucide-react';
import { TableProperties } from 'lucide-react';
import { ListPlus } from 'lucide-react';
import { ToggleLeft, ToggleRight, Edit as EditIcon } from 'lucide-react';

import {
  Calendar,
  Users,
  Building,

  Image as ImageIcon,
  UserPlus,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import DeleteModal from '@/modals/deleteModal';
import { useDispatch } from 'react-redux';
import { capitalize } from '@/utils/captalise';
import { ManagerSection } from './managerCard';
import EditSchemeDetails from './editschemeDetail';
import { toggleSchemeStatus, updateSchemeImages } from '@/store/Action/ProgramAction';

const ProgramOverview = ({ program }) => {
  const dispatch = useDispatch();
  const router = useRouter();

  const [inputCoverImg, setInputCoverImg] = useState(null);
  const [inputMainImg, setInputMainImg] = useState(null);

  // State to control edit mode
  const [isEditing, setIsEditing] = useState(false);

  const mainImgInputRef = useRef(null);
  const bannerImgInputRef = useRef(null);

  if (!program) {
    return (
      <div className="p-6 text-center">
        <p className="text-gray-500">No program data available</p>
      </div>
    );
  }

  const formatDate = dateString => {
    try {
      return dateString
        ? new Date(dateString).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
        : 'Date not available';
    } catch (error) {
      return 'Invalid date';
    }
  };

  function handleToggleRegistration() {
    dispatch(toggleSchemeStatus(program.id));
  }

  const updateMainImage = e => {
    const files = Array.from(e.target.files);

    if (files.length === 0) return;

    const formData = new FormData();
    formData.append("mainImg", files[0]);

    setInputMainImg(URL.createObjectURL(files[0]));

    dispatch(updateSchemeImages(program.id, formData));
  };

  const updateBannerImage = e => {
    const files = Array.from(e.target.files);

    if (files.length === 0) return;

    const formData = new FormData();
    formData.append("coverImg", files[0]);

    setInputCoverImg(URL.createObjectURL(files[0]));

    dispatch(updateSchemeImages(program.id, formData));
  };

  const InfoSection = ({ title, content, icon: Icon, raw }) => {
    if (!content) return null;

    return (
      <Card>
        <CardContent className="p-6">
          <h2 className="flex items-center mb-4 text-xl font-semibold">
            {Icon && <Icon className="mr-2 h-5 w-5 text-[#1E3A84]" />}
            {title}
          </h2>
          {raw ? (
            <p
              className="text-gray-600"
              dangerouslySetInnerHTML={{ __html: content }}
            ></p>
          ) : (
            <p className="text-gray-600">{content}</p>
          )}
        </CardContent>
      </Card>
    );
  };

  const ToggleButton = () => {
    const isOpen = program.registrationStatus === 'open';
    return (
      <Button onClick={handleToggleRegistration}
        variant={isOpen ? 'destructive' : 'default'}
        className="flex items-center gap-2"
      >
        {isOpen ? (
          <ToggleRight className="w-5 h-5" />
        ) : (
          <ToggleLeft className="w-5 h-5" />
        )}
        <span>{isOpen ? 'Close Registration' : 'Open Registration'}</span>
      </Button>
    );
  };

  // If in editing mode, render the edit component
  if (isEditing) {
    return (
      <EditSchemeDetails
        program={program}
        onClose={() => setIsEditing(false)}
      />
    );
  }

  return (
    <div className="px-4 py-6 mx-auto space-y-8 max-w-7xl">
      {/* Program Header with Cover and Main Image */}
      <div className="relative overflow-hidden rounded-xl">
        {/* Cover Image Container */}
        <div className="relative w-full h-48 group">
          {(inputCoverImg || program.coverImg) ? (
            <img
              src={inputCoverImg || program.coverImg}
              alt="Program Cover"
              className="object-cover w-full h-full"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-r from-[#1E3A84] to-[#2A4DA6]">
              <div className="flex flex-col items-center text-white/80">
                <ImageIcon className="w-12 h-12 mb-2" />
                <span className="text-sm">Cover Image Not Available</span>
              </div>
            </div>
          )}

          <div
            className="absolute inset-0 flex flex-col items-center justify-center text-white transition-all duration-100 opacity-0 cursor-pointer bg-black/50 group-hover:opacity-100"
            onClick={() => bannerImgInputRef.current.click()}
          >
            <Camera className='size-12' />
            <span className="text-base">Change Image</span>
          </div>

          <input
            type="file"
            className="hidden"
            accept="image/*"
            onChange={updateBannerImage}
            ref={bannerImgInputRef}
          />
        </div>


        <div className="relative bg-gradient-to-b from-[#1E3A84]/90 to-[#1E3A84] px-4 sm:px-8 pb-8 pt-20 sm:pt-16">

          <div className="absolute transform -translate-x-1/2 -top-12 left-1/2 sm:left-8 sm:translate-x-0">
            <div className="relative w-24 h-24 overflow-hidden border-4 border-white shadow-lg group rounded-xl">
              {(inputMainImg || program.mainImg) ? (
                <img
                  src={inputMainImg || program.mainImg}
                  alt="Program Logo"
                  className="object-cover w-full h-full"
                />
              ) : (
                <div className="flex items-center justify-center w-full h-full bg-white">
                  <ImageIcon className="h-8 w-8 text-[#1E3A84]" />
                </div>
              )}

              <div
                className="absolute inset-0 flex flex-col items-center justify-center text-white transition-all duration-100 opacity-0 cursor-pointer bg-black/50 group-hover:opacity-100"
                onClick={() => mainImgInputRef.current.click()}
              >
                <Camera />
                <span className="text-xs">Change Image</span>
              </div>

              <input
                type="file"
                className="hidden"
                accept="image/*"
                onChange={updateMainImage}
                ref={mainImgInputRef}
              />
            </div>
          </div>

          {/* Program Title and Creation Date */}
          <div className="flex flex-col items-center justify-between w-full pt-16 sm:flex-row sm:pl-32 sm:pt-0">
            <div className='text-center sm:text-left'>
              <h1 className="mb-4 text-3xl font-bold text-white">
                {program.schemeName || 'Untitled Program'}
              </h1>
              {program.createdAt && (
                <div className="flex items-center pb-2 space-x-4 text-gray-100">
                  <Calendar className="w-5 h-5" />
                  <span>
                    <span className="font-bold">Created: </span>
                    {formatDate(program.createdAt)}
                  </span>
                </div>
              )}
              {program.schemeType && (
                <div className="flex items-center space-x-4 text-gray-100">
                  <Building className="w-5 h-5" />
                  <span>
                    <span className="font-bold">Type: </span>
                    {program.schemeType}
                  </span>
                </div>
              )}
            </div>
            {/* Edit Button */}
            <Button
              variant="outline"
              className="mt-4 text-white border-white hover:bg-white/20 sm:mt-0"
              onClick={() => setIsEditing(true)}
            >
              <EditIcon className="w-4 h-4 mr-2" /> Edit Details
            </Button>
          </div>
        </div>
      </div>

      {/* Program Details Section */}
      <div className="flex flex-col items-center justify-between gap-3 mt-4 sm:flex-row">
        <div className="flex items-center space-x-2">
          <Badge
            variant={
              program.registrationStatus === 'open' ? 'success' : 'secondary'
            }
            className="py-1 text-sm"
          >
            Registration:{' '}
            <span
              className={`pl-2 ${program.registrationStatus == 'closed' ? 'text-red-500' : 'text-green-500'}`}
            >
              {capitalize(program.registrationStatus || 'Closed')}
            </span>
          </Badge>
        </div>

        <DeleteModal
          title={
            program.registrationStatus === 'open'
              ? 'Close Registration?'
              : 'Open Registration?'
          }
          bodyText={
            program.registrationStatus === 'open'
              ? 'This will prevent new applications from being submitted. Existing applications will not be affected.'
              : 'This will allow new applications to be submitted for this program.'
          }
          onRemove={handleToggleRegistration}
          buttonText={
            program.registrationStatus === 'open'
              ? 'close registration'
              : 'open registration'
          }
          buttonComponent={<ToggleButton />}
        />
      </div>
      {(program.description || program.schemeObjective) && (
        <div className="grid gap-6 md:grid-cols-2">
          <InfoSection
            title="Description"
            content={program.description}
            icon={NotepadText}
          />
          <InfoSection
            title="Scheme Objective"
            content={program.schemeObjective}
            icon={TableProperties}
            raw={true}
          />
          {program.benefits && (
            <InfoSection
              title="Scheme Benefits"
              content={program.benefits}
              icon={TableProperties}
              raw={true}
            />
          )}
          {program.eligibility && (
            <InfoSection
              title="Scheme Eligibility Criteria"
              content={program.eligibility}
              icon={TableProperties}
              raw={true}
            />
          )}

          {program.nonEligibility && (
            <InfoSection
              title="Scheme Non-Eligibility Criteria"
              content={program.nonEligibility}
              icon={TableProperties}
              raw={true}
            />
          )}
          {program.desiredOutrcome && (
            <InfoSection
              title="Desired Outcomes"
              content={program.desiredOutrcome}
              icon={TableProperties}
              raw={true}
            />
          )}
          {program.guidelines && (
            <InfoSection
              title="Scheme Guidelines"
              content={program.guidelines}
              icon={TableProperties}
              raw={true}
            />
          )}
        </div>
      )}

      {/* Additional Information */}
      {program.additionalinfo?.length > 0 && (
        <Card>
          <CardContent className="p-6">
            <h2 className="flex items-center mb-4 text-xl font-semibold">
              <ListPlus className="mr-2 h-5 w-5 text-[#1E3A84]" />
              Additional Information
            </h2>
            <ul className="space-y-2">
              {program.additionalinfo.map(
                (info, index) =>
                  info && (
                    <li
                      key={index}
                      className="flex items-center space-x-2 text-gray-600"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#1E3A84]"></span>
                      <span>{info}</span>
                    </li>
                  ),
              )}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Manager sections with headers */}
      <Card className="p-4 sm:p-6">
        <div className="flex flex-col items-center justify-between gap-4 mb-8 sm:flex-row">
          <h2 className="flex items-center text-2xl font-bold text-center text-gray-900 sm:text-left">
            <Users className="mr-2 h-6 w-6 text-[#1E3A84]" />
            Managers
          </h2>
          <Button
            className="mt-2 flex items-center gap-2 bg-[#1E3A84] text-white hover:bg-[#152a61]"
            onClick={() =>
              router.push(`/admin/program/${program.id}/selectManager`)
            }
          >
            <UserPlus className="w-4 h-4" />
            Assign Manager
          </Button>
        </div>
        <div className="space-y-8">
          <ManagerSection
            title="Program Managers"
            managers={program.programManagers}
          />
          <ManagerSection
            title="Incubation Managers"
            managers={program.incubationManagers}
          />
          <ManagerSection
            title="Investment Managers"
            managers={program.investmentManagers}
          />
        </div>
      </Card>
    </div>
  );
};

export default ProgramOverview;
