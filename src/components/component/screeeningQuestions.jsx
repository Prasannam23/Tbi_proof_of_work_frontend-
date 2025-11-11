'use client';

import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FetchScreeningQuestion } from '@/store/Action/fetchAllScreeningQuestionAction';

const questionsArray = [
  'Can you work flexible hours?',
  'Do you have experience with remote work?',
  'What are your key strengths?',
  'What is your experience with this position?',
  'Why do you want to join our team?',
  'Can you work flexible hours?',
  'Do you have experience with remote work?',
  'What are your key strengths?',
  'Do you have experience with remote work?',
  'Do you have experience with remote work?',
  'Do you have experience with remote work?',
  'Do you have experience with remote work?',
];

export default function ScreeningQuestions() {
  const dispatch = useDispatch();
  const { data, loading, error, success } = useSelector(
    state => state.screeningQuestion,
  );

  useEffect(() => {
    dispatch(FetchScreeningQuestion());
  }, []);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedQuestions, setSelectedQuestions] = useState([]);
  const [questions, setQuestions] = useState(questionsArray);

  const handleQuestionSelect = question => {
    setSelectedQuestions(prev =>
      prev.includes(question)
        ? prev.filter(q => q !== question)
        : [...prev, question],
    );
  };

  const handleSave = () => {
    setIsModalOpen(false);
  };

  return (
    <div>
      <button
        onClick={() => setIsModalOpen(true)}
        className="h-[50px] w-[120px] rounded-md border border-gray-300 bg-slate-100 transition-colors hover:bg-[#1E3A8A] hover:text-white"
      >
        Add Questions
      </button>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1b1b1b} bg-opacity-50">
          <div className="flex h-fit w-full max-w-lg flex-col rounded-lg bg-white p-6">
            <button
              className="right-4 top-4 text-gray-500 hover:text-gray-700"
              onClick={() => setIsModalOpen(false)}
            >
              Close
            </button>
            <h2 className="mb-4 text-xl font-semibold text-gray-700">
              Screening Questions
            </h2>
            <p className="mb-4 text-gray-500">
              Create and manage a set of questions to screen and evaluate new
              program submissions.
            </p>

            {/* Scrollable questions section */}
            <div className="flex h-[300px] flex-col overflow-y-auto overflow-x-hidden rounded-md border border-gray-300 p-4">
              {questions.map((question, index) => (
                <div key={index} className="mb-2 flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id={`question-${index}`}
                    className="h-4 w-4 rounded border-gray-300 text-blue-500"
                    checked={selectedQuestions.includes(question)}
                    onChange={() => handleQuestionSelect(question)}
                  />
                  <label
                    htmlFor={`question-${index}`}
                    className="w-full p-2 text-gray-700"
                  >
                    {question}
                  </label>
                </div>
              ))}
            </div>

            <div className="mt-4 flex justify-end space-x-4">
              <button
                className="rounded-md bg-gray-200 px-4 py-2 text-gray-700 transition-colors hover:bg-gray-300"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </button>
              <button
                className="rounded-md bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700"
                onClick={handleSave}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
