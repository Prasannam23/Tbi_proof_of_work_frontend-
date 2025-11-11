import { capitalize } from "lodash"
import NumericInputModal from "./reviewDiaglog"
export default function Equipment({requests}) {
    
    return (
        <div className=" w-full  flex flex-col ">
            <h2 className=" text-2xl font-bold  my-4">Assign Equipment</h2>

            <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(266px,1fr))] gap-4 ">
                {requests.map((facility) => (
                    <> 
                        <div key={facility?.resourceId} className="   drop-shadow  rounded-md border border-gray-300 bg-white h-[146px] w-[290px]  px-3 flex items-center justify-center text-white font-bold">
                            <div className="  w-full flex flex-col ">
                                <div className=" flex flex-row  w-full  justify-between  bg-white items-center">
                                    <div className=" flex flex-col  justify-start">
                                        <div className=" text-sm  text-gray-500 font-light">Facilities name</div>
                                        <div className=" text-xl text-black">{capitalize(facility?.resource.resourceName)}</div>

                                    </div>
                                    <NumericInputModal  id={facility.id} reqQuan={facility.requestedQuantity} remQuan={facility?.resource.remainingQuantity} startupId={facility?.startupId}/>
                                </div>

                                <div className=" w-full  bg-white  flex justify-center my-[10px]">
                                    <hr className=" h-[2px] w-[100%] rounded-lg text-[#D0D0D0]" />
                                </div>
                                <div className=" flex w-full justify-between flex-row">

                                    <div className=" flex  flex-col">
                                        <div className="text-gray-600 text-base font-medium">
                                            Available item
                                        </div>
                                        <span className="font-bold text-gray-800">{facility?.resource.remainingQuantity}</span>
                                    </div>

                                    <div className=" flex  flex-col">
                                        <div className="text-gray-600  text-base font-medium">
                                            Requested item
                                        </div>
                                        <span className="font-bold text-gray-800">{facility?.requestedQuantity}</span>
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