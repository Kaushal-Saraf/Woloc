"use client";
import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const sendLocation = async () => {
    if (!email) return setStatus("Please enter an email address");

    setStatus("Fetching your location...");
    try {
      // Get user location
      navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;

        setStatus("Sending email...");
        const res = await fetch("/api/send-location", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, latitude, longitude }),
        });

        const data = await res.json();
        setStatus(data.message);
      });
    } catch (error) {
      console.error(error);
      setStatus("Error getting location or sending email.");
    }
  };

  return (
    <main className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-96 text-center">
        <h1 className="text-2xl font-bold mb-4">📍 Send My Location</h1>

        <input
          type="email"
          placeholder="Enter recipient email"
          className="border border-gray-300 p-2 rounded w-full mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={sendLocation}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          Send My Location
        </button>

        <p className="mt-4 text-sm text-gray-700">{status}</p>
      </div>
    </main>
  );
}
