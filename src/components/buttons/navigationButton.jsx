"use client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";

const NavigationButtons = () => {
    const router = useRouter();

    return (
        <div className="flex w-full   justify-start space-x-4 mb-3 mt-2">
            <Button
                onClick={() => router.back()}
                variant="outline"
                className="group flex items-center space-x-2 px-4 py-2 transition-colors hover:bg-gray-100"
            >
                <ArrowLeft
                    size={16}
                    className="text-gray-600 group-hover:text-gray-900 transition-colors"
                />
                <span className="text-gray-700 group-hover:text-gray-900">Back</span>
            </Button>


        </div>
    );
};

export default NavigationButtons;