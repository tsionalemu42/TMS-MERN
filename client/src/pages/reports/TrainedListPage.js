import React, { useState, useEffect } from "react";
import axios from "axios";
import TrainedListTable from "../../components/Report/TrainedListTable";

const TrainedListPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("/api/report/trained-list");
        setData(response.data.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div className="p-4 bg-[#f0f4f8] min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Trained List Report</h1>
      <TrainedListTable data={data} />
    </div>
  );
};

export default TrainedListPage;
