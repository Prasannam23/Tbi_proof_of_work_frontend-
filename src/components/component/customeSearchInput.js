"use client"
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input"; // Ensure this is the correct import for your project

export default function CustomSearchInput({ handleChange, value, placeholder, className }) {
    return (
        <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
                placeholder={placeholder || "Search startups..."}
                value={value}
                onChange={(e) => handleChange(e)}
                className={`pl-10 pr-4 py-2 w-full bg-gray-50 border-gray-200 focus:bg-white ${className}`}
            />
        </div>
    );
}