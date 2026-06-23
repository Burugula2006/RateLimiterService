// import { useEffect, useState } from "react";
// import api from "../services/api";

// function MetricsDashboard() {

//     const [metrics, setMetrics] = useState(null);

//     useEffect(() => {

//         fetchMetrics();

//         const interval = setInterval(fetchMetrics, 2000);

//         return () => clearInterval(interval);

//     }, []);

//     const fetchMetrics = async () => {

//         try {

//             const response = await api.get("/metrics");

// console.log(response.data);

// setMetrics(response.data);

//         }
//         catch (error) {

//             console.log(error);

//         }

//     };
    

//     if (!metrics) {

//         return (
//             <div className="bg-gray-800 rounded-2xl shadow-xl p-8 w-full max-w-md">
//                 <h2 className="text-3xl font-bold text-white text-center">
//                     Metrics Dashboard
//                 </h2>
//             </div>
//         );

//     }
//     const resetMetrics = async () => {

//     try {

//         await api.post("/metrics/reset");

//         fetchMetrics();

//     }
//     catch (error) {

//         console.log(error);

//     }

// };

//     const total =
//         metrics.allowedRequests +
//         metrics.deniedRequests;

//     const acceptanceRate =
//         total === 0
//             ? 0
//             : (metrics.allowedRequests / total * 100);

//     const rejectionRate =
//         total === 0
//             ? 0
//             : (metrics.deniedRequests / total * 100);

//     return (

//         <div className="bg-gray-800 rounded-2xl shadow-xl p-8 w-full max-w-md">

//             <h2 className="text-3xl font-bold text-white mb-8 text-center">

//                 Metrics Dashboard

//             </h2>

//             <div className="bg-green-600 rounded-xl p-5 mb-5">

//                 <h3 className="text-white text-xl font-semibold">

//                     Allowed Requests

//                 </h3>

//                 <h1 className="text-5xl text-white mt-3">

//                     {metrics.allowedRequests}

//                 </h1>

//             </div>

//             <div className="bg-red-600 rounded-xl p-5 mb-5">

//                 <h3 className="text-white text-xl font-semibold">

//                     Denied Requests

//                 </h3>

//                 <h1 className="text-5xl text-white mt-3">

//                     {metrics.deniedRequests}

//                 </h1>

//             </div>

//             <hr className="border-gray-600 my-6" />

//             <h3 className="text-green-400 text-xl font-semibold">

//                 Acceptance Rate :
//                 {" "}
//                 {acceptanceRate.toFixed(2)}
//                 %

//             </h3>

//             <h3 className="text-red-400 text-xl font-semibold mt-4">

//                 Rejection Rate :
//                 {" "}
//                 {rejectionRate.toFixed(2)}
//                 %

//             </h3>
//             <button
//     onClick={resetMetrics}
//     className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-lg mt-8"
// >

//     Reset Metrics

// </button>

//         </div>

//     );

// }

// export default MetricsDashboard;

import { useEffect, useState } from "react";
import api from "../services/api";

import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend
);

function MetricsDashboard() {

    const [metrics, setMetrics] = useState(null);

    useEffect(() => {

        fetchMetrics();

        const interval = setInterval(
            fetchMetrics,
            2000
        );

        return () => clearInterval(interval);

    }, []);

    const fetchMetrics = async () => {

        try {

            const response =
                await api.get("/metrics");

            setMetrics(response.data);

        }
        catch (error) {

            console.log(error);

        }

    };

    if (!metrics) {

        return (

            <div className="bg-gray-800 rounded-2xl shadow-xl p-8 w-full max-w-md">

                <h2 className="text-3xl font-bold text-white text-center">

                    Metrics Dashboard

                </h2>

            </div>

        );

    }

    const total =
        metrics.allowedRequests +
        metrics.deniedRequests;

    const acceptanceRate =
        total === 0
            ? 0
            : (metrics.allowedRequests / total) * 100;

    const rejectionRate =
        total === 0
            ? 0
            : (metrics.deniedRequests / total) * 100;

    const chartData = {

        labels: [

            "Allowed Requests",

            "Denied Requests"

        ],

        datasets: [

            {

                data: [

                    metrics.allowedRequests,

                    metrics.deniedRequests

                ],

                backgroundColor: [

                    "#22c55e",

                    "#ef4444"

                ],

                borderWidth: 1

            }

        ]

    };

    return (

        <div className="bg-gray-800 rounded-2xl shadow-xl p-8 w-full max-w-md">

            <h2 className="text-3xl font-bold text-white mb-8 text-center">

                Metrics Dashboard

            </h2>

            <Pie data={chartData} />

            <hr className="border-gray-600 my-6" />

            <h3 className="text-green-400 text-xl font-semibold">

                Acceptance Rate :
                {" "}
                {acceptanceRate.toFixed(2)}
                %

            </h3>

            <h3 className="text-red-400 text-xl font-semibold mt-4">

                Rejection Rate :
                {" "}
                {rejectionRate.toFixed(2)}
                %

            </h3>

        </div>

    );

}

export default MetricsDashboard;
