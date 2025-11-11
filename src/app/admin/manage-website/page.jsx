"use client";

import { FaArrowRight } from "react-icons/fa";
import { useRouter } from "next/navigation";

const requestCards = [
  {
    title: "Manage Prototyping Equipments",
    description: "Upload info for Prototyping Equipments",
    route: "prototyping-equipments",
  },
  {
    title: "Manage Incubator Team",
    description: "Update Incubator Team Details",
    route: "incubator-team",
  },
  {
    title: "Manage Seed Committee",
    description: "Seed Committee member details to be updated",
    route: "seed-committee",
  },
  {
    title: "Manage TBI Partners Info",
    description: "Update the details for managing TBI Partners Info",
    route: "partners",
  },
  {
    title: "TBI Top Startups",
    description: "Upload Photos and Content For About",
    route: "top-startups",
  },
];

export default function RequestCards() {
  const router = useRouter();

  return (
    <div className="grid w-full grid-cols-1 gap-4 px-2 py-2 mx-auto sm:gap-6 sm:px-6 max-w-7xl sm:grid-cols-2 md:grid-cols-3">
      {requestCards.map((card, index) => (
        <div
          key={index}
          className="relative flex flex-col justify-between h-48 p-4 transition-shadow duration-300 bg-white shadow-md cursor-pointer sm:p-6 rounded-xl sm:h-56 md:h-60"
          onClick={() =>
            card.route && router.push(`/admin/manage-website/${card.route}`)
          }
        >
          <div>
            <h2 className="text-lg font-semibold text-blue-900 sm:text-xl md:text-2xl">
              {card.title}
            </h2>
            <p className="mt-2 text-sm text-gray-500 sm:text-base">
              {card.description}
            </p>
          </div>
          <button className="absolute p-3 transition bg-gray-100 rounded-full shadow-md sm:p-4 bottom-4 right-4 hover:bg-gray-200">
            <FaArrowRight className="text-base text-blue-900 sm:text-lg" />
          </button>
        </div>
      ))}
    </div>
  );
}
