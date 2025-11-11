import { useState } from 'react';
import { Trash2 } from "lucide-react";
import DeleteModal from '@/modals/deleteModal';

export function Questions({
  index,
  question,
  setQuestionText,
  deleteQuestion,
}) {
  const { id, questionText, status } = question;

  const handleTextChange = (e) => {
    if (status === 'old') {
      return;
    }
    setQuestionText(id, e.target.value);
  };

  return (
    <div className="mt-2 w-full flex flex-col border border-gray-200 justify-start shadow-sm rounded-md mb-4 pb-4">
      {/* Question Header */}
      <div className="w-full min-h-[60px] flex justify-between items-center px-4">
        <div className="flex items-center gap-2">
          <span className="font-medium">{`Question ${index + 1}`}</span>
          <span className={`text-sm px-2 py-1 rounded-full ${
            status === 'new' 
              ? 'bg-yellow-100 text-yellow-800'
              : 'bg-green-100 text-green-800'
          }`}>
            {status === 'new' ? 'Not Saved' : 'Saved'}
          </span>
        </div>
        <div className="flex gap-2">
          <DeleteModal
            title="Remove Question"
            bodyText="Are you sure you want to remove this question?"
            onRemove={() => deleteQuestion(index, id)}
            buttonText="Remove"
            buttonComponent={
              <Trash2 className="text-red-700 hover:text-red-900 cursor-pointer w-5 h-5" />
            }
          />
        </div>
      </div>

      {/* Question Text */}
      <div className="w-full h-fit mt-4 flex justify-between items-center px-4">
        <textarea
          id={`question-${id}`}
          rows="3"
          value={questionText}
          onChange={handleTextChange}
          disabled={status === 'old'}
          className={`p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border
            ${status === 'old' 
              ? 'bg-gray-100 cursor-not-allowed' 
              : 'focus:ring-blue-500 focus:border-blue-500'
            }`}
          placeholder="Write your question here."
        />
      </div>
    </div>
  );
}

export const QuestionSidebar = ({ questions, onQuestionClick }) => (
  <div className="w-full p-2 flex flex-col h-full max-h-[85vh] overflow-y-scroll custom-scrollbar">
    {questions.map((question, index) => (
      <div
        key={question.id}
        className="mb-4 p-3 border-b cursor-pointer hover:bg-gray-50"
        onClick={() => onQuestionClick(index)}
      >
        <div className="flex justify-between items-center">
          <h1 className="text-lg font-medium">{`Question ${index + 1}`}</h1>
          <span className={`text-sm px-2 py-1 rounded-full ${
            question.status === 'new' 
              ? 'bg-yellow-100 text-yellow-800'
              : 'bg-green-100 text-green-800'
          }`}>
            {question.status === 'new' ? 'Not Saved' : 'Saved'}
          </span>
        </div>
      </div>
    ))}
  </div>
);

export default Questions;