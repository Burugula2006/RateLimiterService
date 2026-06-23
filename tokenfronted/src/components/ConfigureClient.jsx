
import { useState } from "react";
import api from "../services/api";

function ConfigureClient() {

    const [clientKey, setClientKey] = useState("");
    const [capacity, setCapacity] = useState("");
    const [refillRate, setRefillRate] = useState("");
    const [algorithm, setAlgorithm] = useState("TOKEN_BUCKET");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await api.post(
                "/admin/config",
                {
                    clientKey,
                    capacity,
                    refillRate,
                    algorithm
                }
            );

            setMessage(response.data);

        } catch (error) {

            setMessage("Error configuring client");

        }

    };

    return (

        <div className="bg-gray-800 rounded-2xl shadow-xl p-8 w-full max-w-md">

            <h2 className="text-3xl font-bold text-white mb-8 text-center">
                Configure Client
            </h2>

            <form
                onSubmit={handleSubmit}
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
                            setClientKey(e.target.value)
                        }
                        className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 outline-none"
                    />

                </div>

                <div>

                    <label className="text-gray-300 block mb-2">
                        Capacity
                    </label>

                    <input
                        type="number"
                        value={capacity}
                        onChange={(e) =>
                            setCapacity(e.target.value)
                        }
                        className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 outline-none"
                    />

                </div>

                <div>

                    <label className="text-gray-300 block mb-2">
                        Refill Rate
                    </label>

                    <input
                        type="number"
                        value={refillRate}
                        onChange={(e) =>
                            setRefillRate(e.target.value)
                        }
                        className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 outline-none"
                    />

                </div>

                <div>

                    <label className="text-gray-300 block mb-2">
                        Algorithm
                    </label>

                    <select
                        value={algorithm}
                        onChange={(e) =>
                            setAlgorithm(e.target.value)
                        }
                        className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600"
                    >

                        <option value="TOKEN_BUCKET">
                            TOKEN_BUCKET
                        </option>

                        <option value="SLIDING_WINDOW">
                            SLIDING_WINDOW
                        </option>

                    </select>

                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-lg"
                >
                    Configure
                </button>

            </form>

            {
                message &&

                <div className="mt-6 text-center">

                    <h3 className="text-green-400 font-semibold">
                        {message}
                    </h3>

                </div>
            }

        </div>

    );

}

export default ConfigureClient;

