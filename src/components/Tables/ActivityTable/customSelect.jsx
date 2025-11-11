import { Listbox } from "@headlessui/react";

const options = [
    { id: "2", name: "Assign by you" },
    { id: "1", name: "Assign to you" },
    { id: "0", name: "All" },
];

export default function CustomSelect({ filterStatus, setFilterStatus }) {
    return (
        <Listbox value={filterStatus} onChange={setFilterStatus}>
            <div className="relative w-[200px]">
                <Listbox.Button className="bg-gray-50 border border-gray-300 rounded-lg text-[#1b1b1b] px-3 py-2 w-full">
                    {options.find((opt) => opt.id === filterStatus)?.name}
                </Listbox.Button>
                <Listbox.Options className="absolute mt-1 w-full bg-white shadow-md rounded-lg">
                    {options.map((option) => (
                        <Listbox.Option
                            key={option.id}
                            value={option.id}
                            className="cursor-pointer px-3 py-2 hover:bg-blue-500 hover:text-white"
                        >
                            {option.name}
                        </Listbox.Option>
                    ))}
                </Listbox.Options>
            </div>
        </Listbox>
    );
}
