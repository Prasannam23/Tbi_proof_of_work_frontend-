'use client';

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
// import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useRef, useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '../ui/textarea';
import SingleFileInput from './SingleFileInput';
import { useDispatch } from 'react-redux';
import { addManualStartup } from '@/store/Action/startupAction';
// import { FileText, Download, X } from 'lucide-react';
// import DocViewer from 'react-doc-viewer';

export function ManualRegistrationDialog({ isOpen, closeModal, schemeID }) {
  const [formValues, setFormValues] = useState({
    name: '',
  });

  const formRef = useRef(null);

  const dispatch = useDispatch();

  const patchForm = (key, value) => {
    setFormValues({
      ...formValues,
      [key]: value,
    });
  };

  const handleSubmit = e => {
    // Add scheme ID
    e.preventDefault();

    const formData = new FormData(formRef.current);
    
    for (const key in formValues) {
      if (formValues[key] instanceof File) {
        formData.append(key, formValues[key]);
      } else {
        formData.append(key, formValues[key] || '');
      }
    }

    formData.append("schemeId", schemeID);

    dispatch(addManualStartup(formData));
  };

  return (
    <Dialog open={isOpen} onOpenChange={closeModal}>
      <DialogContent className="flex h-[80vh] w-[90vw] max-w-4xl flex-col bg-white text-black">
        <DialogHeader className="flex flex-shrink-0 flex-row items-center justify-between border-b pb-4">
          <div className="flex items-center gap-2">
            <DialogTitle className="text-xl">Add Startup</DialogTitle>
          </div>
        </DialogHeader>

        <form
          className="flex h-full flex-col overflow-y-auto"
          onSubmit={handleSubmit}
          ref={formRef}
        >
          <ScrollArea className="">
            <div className="flex flex-col gap-4 px-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium">
                    Name
                  </Label>
                  <Input
                    id="name"
                    value={formValues.name}
                    onChange={e => {
                      patchForm('name', e.target.value);
                    }}
                    placeholder="Enter name"
                    className="w-full"
                    autoComplete="off"
                    required
                  />
                  {/* {error && <p className="text-sm text-red-500">{error}</p>} */}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formValues.email}
                    onChange={e => {
                      patchForm('email', e.target.value);
                    }}
                    placeholder="Enter email"
                    className="w-full"
                    autoComplete="off"
                    required
                  />
                  {/* {error && <p className="text-sm text-red-500">{error}</p>} */}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-medium">
                    Phone
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formValues.phone}
                    onChange={e => {
                      patchForm('phone', e.target.value);
                    }}
                    placeholder="Enter phone number"
                    className="w-full"
                    autoComplete="off"
                    required
                  />
                  {/* {error && <p className="text-sm text-red-500">{error}</p>} */}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dob" className="text-sm font-medium">
                    Date of Birth
                  </Label>
                  <Input
                    id="dob"
                    type="date"
                    value={formValues.dob}
                    onChange={e => {
                      patchForm('dob', e.target.value);
                    }}
                    // placeholder="Enter dob"
                    className="w-full"
                    autoComplete="off"
                    required
                  />
                  {/* {error && <p className="text-sm text-red-500">{error}</p>} */}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="postalAddress" className="text-sm font-medium">
                  Postal Address
                </Label>
                <Input
                  id="postalAddress"
                  value={formValues.postalAddress}
                  onChange={e => {
                    patchForm('postalAddress', e.target.value);
                  }}
                  placeholder="Enter postal address"
                  className="w-full"
                  autoComplete="off"
                  required
                />
                {/* {error && <p className="text-sm text-red-500">{error}</p>} */}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="gender" className="text-sm font-medium">
                    Gender
                  </Label>
                  <Select
                    onValueChange={val => patchForm('gender', val)}
                    value={formValues.gender}
                    required
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select Gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="prefernottosay">Prefer Not To Say</SelectItem>
                    </SelectContent>
                  </Select>
                  {/* {error && <p className="text-sm text-red-500">{error}</p>} */}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category" className="text-sm font-medium">
                    Category
                  </Label>
                  <Select
                    onValueChange={val => patchForm('category', val)}
                    value={formValues.category}
                    required
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General</SelectItem>
                      <SelectItem value="obc">OBC</SelectItem>
                      <SelectItem value="sc">SC</SelectItem>
                      <SelectItem value="st">ST</SelectItem>
                    </SelectContent>
                  </Select>
                  {/* {error && <p className="text-sm text-red-500">{error}</p>} */}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="startupName" className="text-sm font-medium">
                  Startup Name
                </Label>
                <Input
                  id="startupName"
                  value={formValues.startupName}
                  onChange={e => {
                    patchForm('startupName', e.target.value);
                  }}
                  placeholder="Enter startup name"
                  className="w-full"
                  autoComplete="off"
                  required
                />
                {/* {error && <p className="text-sm text-red-500">{error}</p>} */}
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="companyLocation"
                  className="text-sm font-medium"
                >
                  Company Location
                </Label>
                <Input
                  id="companyLocation"
                  value={formValues.companyLocation}
                  onChange={e => {
                    patchForm('companyLocation', e.target.value);
                  }}
                  placeholder="Enter company location"
                  className="w-full"
                  autoComplete="off"
                  required
                />
                {/* {error && <p className="text-sm text-red-500">{error}</p>} */}
              </div>

              <div className="space-y-2">
                <Label htmlFor="companyWebsite" className="text-sm font-medium">
                  Company Website
                </Label>
                <Input
                  id="companyWebsite"
                  type="url"
                  value={formValues.companyWebsite}
                  onChange={e => {
                    patchForm('companyWebsite', e.target.value);
                  }}
                  placeholder="Enter company website"
                  className="w-full"
                  autoComplete="off"
                  required
                />
                {/* {error && <p className="text-sm text-red-500">{error}</p>} */}
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="companyDescription"
                  className="text-sm font-medium"
                >
                  Company Description
                </Label>
                <Textarea
                  id="companyDescription"
                  value={formValues.companyDescription}
                  onChange={e => {
                    patchForm('companyDescription', e.target.value);
                  }}
                  placeholder="Enter company description"
                  className="w-full"
                  required
                />
                {/* {error && <p className="text-sm text-red-500">{error}</p>} */}
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="ideaDescription"
                  className="text-sm font-medium"
                >
                  Idea Description
                </Label>
                <Textarea
                  id="ideaDescription"
                  value={formValues.ideaDescription}
                  onChange={e => {
                    patchForm('ideaDescription', e.target.value);
                  }}
                  placeholder="Enter idea description"
                  className="w-full"
                  required
                />
                {/* {error && <p className="text-sm text-red-500">{error}</p>} */}
              </div>

              <div className="space-y-2">
                <Label htmlFor="resume" className="text-sm font-medium">
                  Resume
                </Label>

                <SingleFileInput
                  file={formValues.resume}
                  setFile={file => patchForm('resume', file)}
                  acceptType=".pdf"
                />
                {/* {error && <p className="text-sm text-red-500">{error}</p>} */}
              </div>

              <div className="space-y-2">
                <Label htmlFor="deck" className="text-sm font-medium">
                  Deck
                </Label>

                <SingleFileInput
                  file={formValues.deck}
                  setFile={file => patchForm('deck', file)}
                  acceptType="image/*"
                  image={true}
                />
                {/* {error && <p className="text-sm text-red-500">{error}</p>} */}
              </div>

              <div className="space-y-2">
                <Label htmlFor="applicantPhoto" className="text-sm font-medium">
                  Applicant Photo
                </Label>

                <SingleFileInput
                  file={formValues.applicantPhoto}
                  setFile={file => patchForm('applicantPhoto', file)}
                  acceptType="image/*"
                  image={true}
                />
                {/* {error && <p className="text-sm text-red-500">{error}</p>} */}
              </div>

              <div className="space-y-2">
                <Label htmlFor="conceptNote" className="text-sm font-medium">
                  Concept Note
                </Label>

                <SingleFileInput
                  file={formValues.conceptNote}
                  setFile={file => patchForm('conceptNote', file)}
                  acceptType=".pdf"
                />
                {/* {error && <p className="text-sm text-red-500">{error}</p>} */}
              </div>

              <div className="space-y-2">
                <Label htmlFor="aspectNote" className="text-sm font-medium">
                  Aspect Note
                </Label>

                <SingleFileInput
                  file={formValues.aspectNote}
                  setFile={file => patchForm('aspectNote', file)}
                  acceptType=".pdf"
                />
                {/* {error && <p className="text-sm text-red-500">{error}</p>} */}
              </div>

              <div className="space-y-2">
                <Label htmlFor="startupLogo" className="text-sm font-medium">
                  Startup Logo
                </Label>

                <SingleFileInput
                  file={formValues.startupLogo}
                  setFile={file => patchForm('startupLogo', file)}
                  acceptType="image/*"
                  image={true}
                />
                {/* {error && <p className="text-sm text-red-500">{error}</p>} */}
              </div>
            </div>
          </ScrollArea>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={closeModal}>
              Cancel
            </Button>
            <Button
              type="submit"
              className="rounded-md bg-[#3b4db4] px-6 py-2 text-white"
            >
              Add Startup
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
