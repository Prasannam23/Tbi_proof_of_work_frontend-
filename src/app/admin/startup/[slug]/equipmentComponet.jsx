import { capitalize } from "lodash"
import NumericInputModal from "./reviewDiaglog"
export default function Equipment() {
    const facilitiesData = [
        {
            id: "F1",
            name: "Chair",
            available: 120,
            requested: 135,
            status: "Assign"
        },
        {
            id: "F2",
            name: "Laptop",
            available: 145,
            requested: 125,
            status: "Assigned"
        },
        {
            id: "F3",
            name: "Table",
            available: 110,
            requested: 130,
            status: "Assign"
        },
        {
            id: "F4",
            name: "Projector",
            available: 55,
            requested: 60,
            status: "Assigned"
        },
        {
            id: "F5",
            name: "Monitor",
            available: 85,
            requested: 90,
            status: "Assign"
        },
        {
            id: "F6",
            name: "Keyboard",
            available: 140,
            requested: 135,
            status: "Assign"
        },
        {
            id: "F7",
            name: "Mouse",
            available: 165,
            requested: 175,
            status: "Assigned"
        },
        {
            id: "F8",
            name: "Headset",
            available: 95,
            requested: 105,
            status: "Assign"
        },
        {
            id: "F9",
            name: "Whiteboard",
            available: 45,
            requested: 50,
            status: "Assign"
        }
    ]
    return (
        <div className=" w-full  flex flex-col ">
            <h2 className=" text-2xl font-bold  my-4">Assign Equipment</h2>

            <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(266px,1fr))] gap-4 ">
                {facilitiesData.map((facility) => (
                    <>
                        <div key={facility.id} className="   drop-shadow  rounded-md border border-gray-300 bg-white h-[146px] w-[290px]  px-3 flex items-center justify-center text-white font-bold">
                            <div className="  w-full flex flex-col ">
                                <div className=" flex flex-row  w-full  justify-between  bg-white items-center">
                                    <div className=" flex flex-col  justify-start">
                                        <div className=" text-sm  text-gray-500 font-light">Facilities name</div>
                                        <div className=" text-xl text-black">{capitalize(facility.name)}</div>

                                    </div>
                                    <NumericInputModal />
                                </div>

                                <div className=" w-full  bg-white  flex justify-center my-[10px]">
                                    <hr className=" h-[2px] w-[100%] rounded-lg text-[#D0D0D0]" />
                                </div>
                                <div className=" flex w-full justify-between flex-row">

                                    <div className=" flex  flex-col">
                                        <div className="text-gray-600 text-base font-medium">
                                            Available item
                                        </div>
                                        <span className="font-bold text-gray-800">120</span>
                                    </div>

                                    <div className=" flex  flex-col">
                                        <div className="text-gray-600  text-base font-medium">
                                            Requested item
                                        </div>
                                        <span className="font-bold text-gray-800">120</span>
                                    </div>


                                </div>

                            </div>
                        </div>
                    </>
                ))}
            </div>

        </div>
    )
}