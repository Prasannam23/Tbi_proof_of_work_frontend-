import { UserRoundPlus } from 'lucide-react';
export function HoverEffetcButton({ buttonText, buttonImg, onClickMethod }) {
    return (
        <>
            <button
                onClick={onClickMethod}
                className="flex cursor-pointer items-center justify-center gap-3 rounded-lg border border-[#C8C8C8] px-5 py-2 text-[#1E3A8A] shadow-md hover:bg-[#1E3A8A] hover:text-white"
            >
                {/* {ButtonIcon && <ButtonIcon className="w-6 h-6" />} */}
                {buttonImg && <Trash2 />}
                <span>{buttonText}</span>
            </button>
        </>
    );
}
