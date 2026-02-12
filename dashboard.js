import axios from "axios";
import { useEffect } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function Dashboard() {

  useEffect(() => {
    socket.on("receiveAlert", msg => alert(msg));
  }, []);

  const startEmergency = async () => {
    await axios.post("http://localhost:5000/api/ambulance/start", {
      vehicleId: "AMB-01",
      status: "en_route",
      hospital: "City Hospital",
      startedAt: new Date()
    });

    const res = await axios.post(
      "http://localhost:5000/api/ambulance/predict-route",
      { hour: 18, vehicles: 120, weather: 1 }
    );

    alert("Suggested Route: " + res.data.route);
  };

  const sendAlert = () => {
    socket.emit("sendAlert", "🚑 Ambulance nearby! Please clear road!");
  };

  return (
    <div>
      <h1>ClearRoute Dashboard</h1>
      <button onClick={startEmergency}>Start Emergency</button>
      <button onClick={sendAlert}>Send Citizen Alert</button>
    </div>
  );
}

export default Dashboard;
