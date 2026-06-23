
import ConfigureClient from "./components/ConfigureClient";
import CheckRequest from "./components/CheckRequest";
import MetricsDashboard from "./components/MetricsDashboard";

function App() {

    return (

        <div className="min-h-screen bg-gray-900">

            <div className="max-w-7xl mx-auto p-8">

                <h1 className="text-5xl font-bold text-white text-center mb-12">

                    Token Bucket Rate Limiter

                </h1>

                <div className="grid md:grid-cols-3 gap-8">

                    <ConfigureClient />

                    <CheckRequest />

                    <MetricsDashboard />

                </div>

            </div>

        </div>

    );

}

export default App;
