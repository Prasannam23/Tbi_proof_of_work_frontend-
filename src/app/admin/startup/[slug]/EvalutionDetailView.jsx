import React from 'react';
import { ChevronLeft, Award } from 'lucide-react';

const EvaluationDetailView = ({ evaluation, onBack }) => {
    // Ensure default values and type safety
    const panelMemberName = evaluation?.panelMemberName || 'Unknown Panel Member';
    const totalScore = evaluation?.totalScore || 0;
    const maxScore = evaluation?.maxScore || 50;

    return (
        <div className="min-h-screen bg-gray-100 p-4">
            {/* Header with Back Button and Total Score */}
            <div className="flex justify-between items-center mb-6">
                <button
                    onClick={onBack}
                    className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
                >
                    <ChevronLeft className="mr-2" /> Back
                </button>

                <div className="flex items-center bg-blue-100 rounded-full px-4 py-2">
                    <Award className="mr-2 text-blue-600" />
                    <span className="font-bold text-blue-800">
                        {totalScore} / {maxScore}
                    </span>
                </div>
            </div>

            {/* Panel Member Name */}
            <h2 className="text-xl font-semibold text-center mb-4 text-gray-700">
                Evaluated by: {panelMemberName}
            </h2>

            {/* Questions Grid */}
            <div className="grid gap-4">
                {evaluation?.answers && evaluation.answers.map((answer, index) => (
                    <div
                        key={answer.id || index}
                        className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition-shadow"
                    >
                        <div className="flex justify-between items-start">
                            <h3 className="text-md font-medium text-gray-800 flex-grow pr-4">
                                {answer.questionRef?.questionText || 'Unnamed Question'}
                            </h3>

                            <div className={`
                px-3 py-1 rounded-full text-sm font-bold 
                ${answer.score >= 8 ? 'bg-green-100 text-green-800' :
                                    answer.score >= 5 ? 'bg-yellow-100 text-yellow-800' :
                                        'bg-red-100 text-red-800'
                                }
              `}>
                                {answer.score} pts
                            </div>
                        </div>

                        {answer.comment && (
                            <p className="text-sm text-gray-600 mt-2 italic">
                                Comment: {answer.comment}
                            </p>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default EvaluationDetailView;