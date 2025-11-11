import Evaluation from "@/components/startup/evaluation";
import { fetchEvaluationScores, onboardStartup, rejectStartup } from "@/store/Action/startupAction";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import EvaluationDetailView from "./EvalutionDetailView";
import Spinner from "@/components/component/spinner";
import DeleteModal from "@/modals/deleteModal";
export default function EvaluationScore({ regId, status }) {
    const searchParams = useSearchParams();
    const view = searchParams.get("view");
    const [data, setData] = useState();
    const router = useRouter();

    const changeTab = (view) => {
        const params = new URLSearchParams(window.location.search); // Get current params

        if (view === "home") {
            params.delete("view"); // Remove `view` param when switching to "home"
        } else {
            params.set("view", view); // Update `view` param
        }

        router.replace(`?${params.toString()}`); // Update URL while keeping other params
    };


    const dispatch = useDispatch();
    const { evaluationScores, loading } = useSelector((state) => state.StartupReducer);
    useEffect(() => {
        if (regId && (regId != evaluationScores?.registrationId)) {
            dispatch(fetchEvaluationScores(regId));
        }
        // dispatch(fetchEvaluationScores(regId));
    }, [regId])
    function onBoard() {
        dispatch(onboardStartup(regId));
    }
    function Reject() {
        dispatch(rejectStartup(regId))
    }


    useEffect(() => {


        if (evaluationScores) {
            setData(evaluationScores)
        }
    }, [evaluationScores])



    return (
        <>
            {loading  && <Spinner />}
            <div className=" ">

                {view && (

                    <>



                        <EvaluationDetailView evaluation={data?.evaluationPanelMemberInstances[parseInt(view - 1)]}
                            onBack={() => { changeTab("home") }} />

                    </>
                )

                }
                {!view && (
                    <div className=" w-full flex flex-col gap-5">

                        <Evaluation
                            changeTab={changeTab}
                            data={data}
                        />
                        {status && (status == 'evaluated') && <div className="  w-full  flex justify-end pr-5">
                            <div className=" flex flex-row  gap-4">
                                <DeleteModal
                                    title={"Reject Startup"}
                                    bodyText={"Are you want to sure to Reject Startup"}
                                    onRemove={Reject}
                                    buttonText={"On Board"}
                                    buttonComponent={<button className=" px-4 py-2  bg-red-500 text-white rounded-md">Reject</button>}
                                />
                                <DeleteModal
                                    title={"OnBoardStartup"}
                                    bodyText={"Are you want to sure to onBoard Startup"}
                                    onRemove={onBoard}
                                    buttonText={"On Board"}
                                    buttonComponent={<button className=" px-4 py-2 bg-[#1E3A8A] text-white rounded-md">Onboard</button>}
                                />

                            </div>
                        </div>}

                    </div>

                )

                }
            </div>

        </>
    )
}
