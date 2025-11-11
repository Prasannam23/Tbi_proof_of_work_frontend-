import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Edit } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import dynamic from 'next/dynamic';
import { updateScheme } from '@/store/Action/ProgramAction';

const JoditComponent = dynamic(
  () => import('@/components/component/JoditComponent'),
  {
    ssr: false,
    loading: () => (
      <div className="border rounded-md p-4 bg-gray-50">
        <p className="text-gray-500">Loading editor...</p>
      </div>
    ),
  }
);

const EditSchemeDetails = ({ program, onClose }) => {
  const dispatch = useDispatch();

  const [programData, setProgramData] = useState(program);

  const patchProgramData = (key, value) => {
    setProgramData(d => ({ ...d, [key]: value }));
  };

  // Handle form submission
  const handleSubmit = e => {
    e.preventDefault();
    dispatch(updateScheme(programData));
    onClose();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-4 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Card className="shadow-lg">
          <CardHeader className="bg-[#1E3A84] text-white rounded-t-lg">
            <CardTitle className="flex items-center text-lg sm:text-xl">
              <Edit className="mr-2 h-5 w-5 sm:h-6 sm:w-6" />
              Edit Scheme Details
            </CardTitle>
          </CardHeader>
          
          <CardContent className="p-4 sm:p-6 lg:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Program Title */}
              <div className="space-y-2">
                <Label htmlFor="schemeName" className="text-base sm:text-lg font-semibold text-gray-900">
                  Program Title
                </Label>
                <Input
                  id="schemeName"
                  value={programData.schemeName || ''}
                  onChange={e => patchProgramData('schemeName', e.target.value)}
                  placeholder="Enter program title"
                  className="w-full text-sm sm:text-base"
                  autoComplete="off"
                  required
                />
              </div>

              {/* Program Description */}
              <div className="space-y-2">
                <Label htmlFor="description" className="text-base sm:text-lg font-semibold text-gray-900">
                  Program Description
                </Label>
                <Textarea
                  className="resize-none text-sm sm:text-base min-h-[100px] sm:min-h-[120px]"
                  placeholder="Enter program description"
                  id="description"
                  onChange={e => patchProgramData('description', e.target.value)}
                  rows="4"
                  required
                  value={programData.description || ''}
                />
              </div>

              {/* Scheme Type */}
              <div className="space-y-2">
                <Label htmlFor="schemeType" className="text-base sm:text-lg font-semibold text-gray-900">
                  Scheme Type
                </Label>
                <Select
                  value={programData.schemeType || ''}
                  onValueChange={val => patchProgramData('schemeType', val)}
                  required
                >
                  <SelectTrigger className="w-full text-sm sm:text-base">
                    <SelectValue placeholder="Select Scheme Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="eir">EIR</SelectItem>
                    <SelectItem value="grant">Grant</SelectItem>
                    <SelectItem value="training_program">
                      Training Program
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Rich Text Editor Fields */}
              <div className="space-y-6">
                
                {/* Program Objective */}
                <div className="space-y-2">
                  <Label htmlFor="schemeObjective" className="text-base sm:text-lg font-semibold text-gray-900">
                    Program Objective
                  </Label>
                  <div className="min-h-[200px] sm:min-h-[250px]">
                    <JoditComponent
                      content={programData.schemeObjective || ''}
                      setContent={val => patchProgramData('schemeObjective', val)}
                      placeholder="Enter program objective"
                    />
                  </div>
                </div>

                {/* Program Benefits */}
                <div className="space-y-2">
                  <Label htmlFor="benefits" className="text-base sm:text-lg font-semibold text-gray-900">
                    Program Benefits
                  </Label>
                  <div className="min-h-[200px] sm:min-h-[250px]">
                    <JoditComponent
                      content={programData.benefits || ''}
                      setContent={val => patchProgramData('benefits', val)}
                      placeholder="Enter program benefits"
                    />
                  </div>
                </div>

                {/* Program Eligibility Criteria */}
                <div className="space-y-2">
                  <Label htmlFor="eligibility" className="text-base sm:text-lg font-semibold text-gray-900">
                    Program Eligibility Criteria
                  </Label>
                  <div className="min-h-[200px] sm:min-h-[250px]">
                    <JoditComponent
                      content={programData.eligibility || ''}
                      setContent={val => patchProgramData('eligibility', val)}
                      placeholder="Enter program eligibility criteria"
                    />
                  </div>
                </div>

                {/* Program Non-eligibility Criteria */}
                <div className="space-y-2">
                  <Label htmlFor="nonEligibility" className="text-base sm:text-lg font-semibold text-gray-900">
                    Program Non-eligibility Criteria
                  </Label>
                  <div className="min-h-[200px] sm:min-h-[250px]">
                    <JoditComponent
                      content={programData.nonEligibility || ''}
                      setContent={val => patchProgramData('nonEligibility', val)}
                      placeholder="Enter program non-eligibility criteria"
                    />
                  </div>
                </div>

                {/* Program Outcomes */}
                <div className="space-y-2">
                  <Label htmlFor="desiredOutcome" className="text-base sm:text-lg font-semibold text-gray-900">
                    Program Outcomes
                  </Label>
                  <div className="min-h-[200px] sm:min-h-[250px]">
                    <JoditComponent
                      content={programData.desiredOutcome || ''}
                      setContent={val => patchProgramData('desiredOutcome', val)}
                      placeholder="Enter program outcomes"
                    />
                  </div>
                </div>

                {/* Program Guidelines */}
                <div className="space-y-2">
                  <Label htmlFor="guidelines" className="text-base sm:text-lg font-semibold text-gray-900">
                    Program Guidelines
                  </Label>
                  <div className="min-h-[200px] sm:min-h-[250px]">
                    <JoditComponent
                      content={programData.guidelines || ''}
                      setContent={val => patchProgramData('guidelines', val)}
                      placeholder="Enter program guidelines"
                    />
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="pt-6 border-t border-gray-200">
                <div className="flex flex-col sm:flex-row sm:justify-end space-y-3 sm:space-y-0 sm:space-x-4">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={onClose}
                    className="w-full sm:w-auto order-2 sm:order-1"
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    className="w-full sm:w-auto bg-[#1E3A84] hover:bg-[#152a61] order-1 sm:order-2"
                  >
                    Save Changes
                  </Button>
                </div>
              </div>
              
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EditSchemeDetails;