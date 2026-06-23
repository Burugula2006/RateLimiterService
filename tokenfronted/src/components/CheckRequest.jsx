
import { useState } from "react";
import api from "../services/api";

function CheckRequest() {

    const [clientKey, setClientKey] = useState("");
    const [response, setResponse] = useState(null);

    const [requestCount, setRequestCount] = useState(0);
    const [allowedCount, setAllowedCount] = useState(0);
    const [deniedCount, setDeniedCount] = useState(0);

   const [requestHistory, setRequestHistory] = useState([]);

    const handleCheck = async (e) => {

        e.preventDefault();

        try {

            const res = await api.post(
                "/api/check",
                {
                    clientKey
                }
            );

            setRequestCount(prev => prev + 1);

            if (res.data.allowed) {

                setAllowedCount(prev => prev + 1);

            } else {

                setDeniedCount(prev => prev + 1);

            }

            setRequestHistory(prev => [
                ...prev,
                {
                    number: prev.length + 1,
                    status: res.data.allowed,
                    time: new Date().toLocaleTimeString()
                }
            ]);

            setResponse(res.data);

        }
        catch (error) {

            if (error.response) {

                setRequestCount(prev => prev + 1);

                setDeniedCount(prev => prev + 1);

                setRequestHistory(prev => [
                    ...prev,
                    {
                        number: prev.length + 1,
                        status: false,
                        time: new Date().toLocaleTimeString()
                    }
                ]);

                setResponse(error.response.data);

            }
            else {

                console.log(error);

            }

        }

    };

    return (

        <div className="bg-gray-800 rounded-2xl shadow-xl p-8 w-full max-w-md">

            <h2 className="text-3xl font-bold text-white mb-8 text-center">
                Check Request
            </h2>

            <form
                onSubmit={handleCheck}
                className="space-y-5"
            >

                <div>

                    <label className="text-gray-300 block mb-2">
                        Client Key
                    </label>

                    <input
                        type="text"
                        value={clientKey}
                        onChange={(e) =>
                            setClientKey(e.target.value)}
                        className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600"
                    />

                </div>

                <button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold p-3 rounded-lg"
                >
                    Check
                </button>

            </form>

            {

                response &&

                <div className="mt-8 space-y-4">

                    <h3
                        className={`text-2xl font-bold ${
                            response.allowed
                                ? "text-green-400"
                                : "text-red-400"
                        }`}
                    >
                        Allowed :
                        {" "}
                        {response.allowed
                            ? "TRUE"
                            : "FALSE"}
                    </h3>

                    <h3 className="text-blue-400 text-xl font-semibold">

                        Remaining Tokens :
                        {" "}
                        {response.remainingTokens.toFixed(2)}

                    </h3>

                   

                    <hr className="border-gray-600" />

                    <h3 className="text-yellow-400 text-xl font-semibold">

                        Total Requests :
                        {" "}
                        {requestCount}

                    </h3>

                    <h3 className="text-green-400 text-xl font-semibold">

                        Allowed Requests :
                        {" "}
                        {allowedCount}

                    </h3>

                    <h3 className="text-red-400 text-xl font-semibold">

                        Denied Requests :
                        {" "}
                        {deniedCount}

                    </h3>

                    <hr className="border-gray-600" />

                    <h3 className="text-white text-xl font-semibold">

                        Request History

                    </h3>

                    <div className="space-y-2 max-h-72 overflow-y-auto">

                        {

                            requestHistory.map((req) => (

                                <div
                                    key={req.number}
                                    className={`p-3 rounded-lg font-semibold ${
                                        req.status
                                            ? "bg-green-600"
                                            : "bg-red-600"
                                    }`}
                                >

                                    <span className="font-mono">

                                        {req.time}

                                    </span>

                                    {"  |  "}

                                    Req #{req.number}

                                    {" → "}

                                    {

                                        req.status
                                            ? "ACCEPTED ✅"
                                            : "DENIED ❌"

                                    }

                                </div>

                            ))

                        }

                    </div>

                </div>

            }

        </div>

    );

}

export default CheckRequest;

