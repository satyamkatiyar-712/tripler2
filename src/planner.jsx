import React, { useState } from "react";
import { Toaster, toast } from "react-hot-toast";

import SearchPanel from "./components/SearchPanel";
import LoadingPlanner from "./components/LoadingPlanner";
import ResultDashboard from "./components/ResultDashboard";

export default function Planner() {
 
  const [appState, setAppState] = useState("search");
  const [itineraryData, setItineraryData] = useState(null);

  const generateTrip = async (searchData) => {
    if (!searchData.destination.trim()) {
      toast.error("Destination is required!");
      return;
    }

    setAppState("loading");
    setItineraryData(null);

    try {
      
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(searchData), 
      });

      if (!res.ok) throw new Error("Network error");

      const data = await res.json();

    
      if (data.error) {
        toast.error(data.error, {
          duration: 5000,
        });
        setAppState("search"); 
        return;
      }

     
      if (!data.days || !Array.isArray(data.days)) {
        throw new Error("Malformed data from AI");
      }

      setItineraryData(data);
      setAppState("results");
      toast.success("Trip planned successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to generate plan. Try again.");
      setAppState("search");
    }
  };

  return (
    <div
      className="relative min-h-screen w-full max-w-7xl mx-auto font-sans selection:bg-orange-500 selection:text-white bg-cover bg-center bg-fixed"
      style={{
        backgroundImage: "url('images/planner.webp')",
      }}
    >
     
      <div className="absolute inset-0 bg-black/40 z-0 pointer-events-none"></div>

     
      <div className="relative z-10 h-full w-full flex flex-col">
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: 'white',
              color: 'black',
              borderRadius: '9999px', 
              textAlign: 'center', 
              maxWidth: '500px',
              padding: '12px 24px',
              fontWeight: '600',
              boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
            },
            success: {
              iconTheme: {
                primary: '#16a34a', 
                secondary: 'white',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444', 
                secondary: 'white',
              },
            },
          }}
        />

       
        {appState === "search" && <SearchPanel onGenerate={generateTrip} />}

        {appState === "loading" && <LoadingPlanner />}

        {appState === "results" && itineraryData && (
          <div className="absolute inset-0 z-20 w-full min-h-screen bg-[#fafafa] overflow-y-auto">
            <ResultDashboard data={itineraryData} />
          </div>
        )}
      </div>
    </div>
  );
}