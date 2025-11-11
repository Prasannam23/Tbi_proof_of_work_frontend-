"use client"
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FetchScreeningQuestion } from '@/store/Action/fetchAllScreeningQuestionAction';
import { Create_Scheme } from '@/store/Action/createSchemeAction';
import toast, { Toaster } from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import SingleFileInput from '@/components/component/SingleFileInput';
import { AddPredefinedQuestionDialog } from '@/components/component/AddPredefinedQuestionDialog';
import dynamic from 'next/dynamic';

const JoditComponent = dynamic(() => import('@/components/component/JoditComponent'), {
  ssr: false,
});

export default function CreateProgram() {
  const router = useRouter();

  const dispatch = useDispatch();
  const {
    data: screeningQuestions,
    loading,
    error,
    success,
  } = useSelector(state => state.screeningQuestion);
  const { error: Error, success: Success } = useSelector(
    state => state.createScheme,
  );

  const [isQuestionModalOpen, setQuestionModalOpen] = useState(false);

  const [selectedQuestions, setSelectedQuestions] = useState([]);
  const [customQuestions, setCustomQuestions] = useState([]);

  const [programData, setProgramData] = useState({});
  const [count, setCount] = useState(0);

  useEffect(() => {
    dispatch(FetchScreeningQuestion());
  }, []);

  useEffect(() => {
    setCount(selectedQuestions?.length + customQuestions?.length);
  }, [selectedQuestions, customQuestions]);

  const patchProgramData = (key, value) => {
    setProgramData(d => ({ ...d, [key]: value }));
  };

  const handleSubmit = () => {
    const formData = new FormData();

    formData.append('schemeName', programData?.title);
    formData.append('schemeType', programData?.type);
    formData.append('mainImg', programData?.mainImg);
    formData.append('coverImg', programData?.coverImg);
    formData.append('description', programData?.description);
    formData.append('schemeObjective', programData?.objective);
    formData.append('benefits', programData?.benefits);
    formData.append('eligibility', programData?.eligibility);
    formData.append('nonEligibility', programData?.nonEligibility);
    formData.append('desiredOutcome', programData?.outcomes);
    formData.append('guidelines', programData?.guidelines);
    formData.append(
      'questions',
      JSON.stringify(
        selectedQuestions
          ?.map(question => ({
            id: question.id,
          }))
          .concat(customQuestions),
      ),
    );

    dispatch(Create_Scheme(formData, router));
  };
  useEffect(() => {
    if (Error) {
      toast.error(Error.message || 'there was an error occured pls try again');
    } else if (Success) {
      setProgramData({});
      setSelectedQuestions([]);
      setCustomQuestions([]);

      toast.success("Scheme Created Successfully");
    }
  }, [Error, Success]);

  return (
    <>
      <div className="flex h-full w-full flex-col overflow-hidden">
        <div className="h-full w-full px-[2%]">
          <div className="custom-scrollbar relative h-full w-full overflow-y-auto rounded-md border border-gray-300 bg-white py-[30px]">
            <div className="flex w-full items-center justify-center">
              <div className="text-2xl font-bold text-[#1E3A8A]">
                ADD PROGRAM DETAILS TO CREATE A PROGRAM
              </div>
            </div>

            <div className="flex flex-col gap-4 px-12 py-4">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-lg font-semibold">
                  Program Title
                </Label>
                <Input
                  id="title"
                  value={programData?.title}
                  onChange={e => {
                    patchProgramData('title', e.target.value);
                  }}
                  placeholder="NIDHI EIR"
                  className="w-full text-lg"
                  autoComplete="off"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-lg font-semibold">
                  Program Description
                </Label>

                <Textarea
                  className="resize-none text-lg"
                  placeholder="Enter program description"
                  id="description"
                  onChange={e => {
                    patchProgramData('description', e.target.value);
                  }}
                  rows="4"
                  required
                >
                  {programData?.description}
                </Textarea>
              </div>

              <div className="space-y-2">
                <Label htmlFor="type" className="text-lg font-semibold">
                  Scheme Type
                </Label>
                <Select
                  value={programData.type}
                  onValueChange={val => patchProgramData('type', val)}
                  required
                >
                  <SelectTrigger className="w-full">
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

              <div className="space-y-2">
                <Label htmlFor="mainImg" className="text-lg font-semibold">
                  Main Image
                </Label>

                <SingleFileInput
                  file={programData.mainImg}
                  setFile={file => patchProgramData('mainImg', file)}
                  acceptType="image/*"
                  image={true}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="coverImg" className="text-lg font-semibold">
                  Cover Image
                </Label>

                <SingleFileInput
                  file={programData.coverImg}
                  setFile={file => patchProgramData('coverImg', file)}
                  acceptType="image/*"
                  image={true}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="objective" className="text-lg font-semibold">
                  Program Objective
                </Label>

                <JoditComponent
                  content={programData.objective}
                  setContent={val => patchProgramData('objective', val)}
                  placeholder="Enter program objective"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="benefits" className="text-lg font-semibold">
                  Program Benefits
                </Label>

                <JoditComponent
                  content={programData.benefits}
                  setContent={val => patchProgramData('benefits', val)}
                  placeholder="Enter program benefits"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="eligibility" className="text-lg font-semibold">
                  Program Eligibility Criteria
                </Label>

                <JoditComponent
                  content={programData.eligibility}
                  setContent={val => patchProgramData('eligibility', val)}
                  placeholder="Enter program eligibility criteria"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="nonEligibility"
                  className="text-lg font-semibold"
                >
                  Program Non-eligibility Criteria
                </Label>

                <JoditComponent
                  content={programData.nonEligibility}
                  setContent={val => patchProgramData('nonEligibility', val)}
                  placeholder="Enter program non-eligibility criteria"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="outcomes" className="text-lg font-semibold">
                  Program Outcomes
                </Label>

                <JoditComponent
                  content={programData.outcomes}
                  setContent={val => patchProgramData('outcomes', val)}
                  placeholder="Enter program outcomes"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="guidelines" className="text-lg font-semibold">
                  Program Guidelines
                </Label>

                <JoditComponent
                  content={programData.guidelines}
                  setContent={val => patchProgramData('guidelines', val)}
                  placeholder="Enter program guidelines"
                />
              </div>

              <div className="flex h-fit w-full justify-between">
                <div className="flex gap-4">
                  <div className="flex flex-row justify-start">
                    <div className="relative">
                      <div
                        className={`absolute right-[-2px] top-[-5px] h-[20px] w-[20px] rounded-full bg-white text-center text-sm font-semibold ${count > 0 ? 'text-green-600' : 'text-gray-600'}`}
                      >
                        {count > 0 ? `${count}` : '0'}
                      </div>
                      <button
                        onClick={() => setQuestionModalOpen(true)}
                        className={`rounded px-4 py-2 shadow-md hover:bg-blue-600 hover:text-white ${isQuestionModalOpen ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'}`}
                      >
                        Add Question
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <button
                    onClick={handleSubmit}
                    className="mr-4 rounded-md bg-blue-600 px-6 py-3 text-white transition-colors hover:bg-blue-700"
                  >
                    Submit
                  </button>
                </div>


                <AddPredefinedQuestionDialog
                  isOpen={isQuestionModalOpen}
                  closeModal={() => setQuestionModalOpen(false)}
                  questions={screeningQuestions}
                  selectedQuestions={selectedQuestions}
                  setSelectedQuestions={setSelectedQuestions}
                  customQuestions={customQuestions}
                  setCustomQuestions={setCustomQuestions}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
