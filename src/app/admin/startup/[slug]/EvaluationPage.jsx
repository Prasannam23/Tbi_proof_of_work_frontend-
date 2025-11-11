import Evaluation from "@/components/startup/evaluation";
import { fetchEvaluationScores, onboardStartup, rejectStartup } from "@/store/Action/startupAction";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import EvaluationDetailView from "./EvalutionDetailView";
import Spinner from "@/components/component/spinner";
import DeleteModal from "@/modals/deleteModal";

export default function EvaluationScore({ regId }) {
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

        router.replace(`?${params.toString()}`);
    }

    const dispatch = useDispatch();
    const { evaluationScores, loading, evaluationData } = useSelector((state) => state.StartupReducer);


    useEffect(() => {
        if (regId && (regId != evaluationScores?.registrationId)) {
            dispatch(fetchEvaluationScores(regId));
        }
    }, [regId]);

    function onBoard() {
        dispatch(onboardStartup(regId));
    }

    function Reject() {
        dispatch(rejectStartup(regId));
    }

    useEffect(() => {
        if (evaluationScores && evaluationScores?.registrationId == regId) {
            // Merge the passed status and date with the evaluation data
            setData({
                ...evaluationScores,

            });
        }
    }, [evaluationScores, regId]);

    // Status display component that's always shown
    const StatusDisplay = () => (
        <div className="bg-white p-4 rounded-md shadow-sm mb-4">
            <div className="flex justify-between items-center">
                <div>
                    <span className="font-semibold mr-2">Status:</span>
                    <span className={`px-2 py-1 text-sm rounded-full ${data?.status === "pending" ? "bg-yellow-100 text-yellow-800" :
                        data?.status === "approved" ? "bg-green-100 text-green-800" :
                            "bg-red-100 text-red-800"
                        }`}>
                        {data?.status || "pending"}
                    </span>
                </div>
                <div>
                    <span className="font-semibold mr-2">Evaluation Date:</span>
                    <span className="text-gray-600">
                        {data?.date ? new Date(data.date).toLocaleDateString() : "N/A"}
                    </span>
                </div>
            </div>
        </div>
    );

    return (
        <>
            {loading && <Spinner />}
            <div className="w-full">
                {/* Always show status and date at the top regardless of view */}
                {data && <StatusDisplay />}

                {view && (
                    <>
                        <EvaluationDetailView
                            evaluation={data?.evaluationPanelMemberInstances[parseInt(view - 1)]}
                            onBack={() => { changeTab("home") }}
                        />
                    </>
                )}

                {!view && (
                    <div className="w-full flex flex-col gap-5">
                        <Evaluation
                            changeTab={changeTab}
                            data={data}
                        />
                    </div>
                )}
            </div>
        </>
    );
}