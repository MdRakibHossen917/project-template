import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

const DetailsItems = () => {
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/posts/1"
        );
        setItem(response.data);
      } catch (error) {
        console.error("Error fetching item details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, []);

  if (loading) {
    return <p className="text-center mt-10">Loading details...</p>;
  }

  return (
    <div className="max-w-3xl mx-auto p-10 bg-white text-gray-900 shadow-lg rounded-lg">
      <h2 className="text-3xl font-bold mb-4">{item.title}</h2>
      <p className="text-gray-700 mb-6">{item.body}</p>

      <button
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        onClick={() => navigate("/items")}
      >
        Back to Items
      </button>
    </div>
  );
};

export default DetailsItems;
