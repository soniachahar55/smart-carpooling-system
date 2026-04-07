import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      
      <h1 className="text-3xl font-bold mb-6">Dashboard 🚗</h1>

      <button
        onClick={() => navigate("/create-ride")}
        className="bg-green-600 text-white px-4 py-2 rounded mb-4"
      >
        + Create Ride
      </button>

      <div className="bg-white p-4 rounded shadow">
        <p>No rides available yet.</p>
      </div>

    </div>
  );
}

export default Dashboard;