import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

const Items = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const handleDetails = (id) => {
    navigate(`/items/${id}`);
  };

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/posts"
        );
        setItems(response.data);
      } catch (error) {
        console.error("Error fetching items:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  if (loading) {
    return <p className="text-center mt-10">Loading items...</p>;
  }

  return (
    <div className="p-20">
      <h2 className="text-4xl font-bold mb-6 text-center">Items</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white text-gray-800 p-5 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col"
          >
            <h3 className="text-xl text-gray-800 font-semibold mb-2">
              {item.title}
            </h3>
            <p className="text-gray-700 flex-grow">{item.body}</p>
            <button
              onClick={() => handleDetails(item.id)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition mt-4"
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Items;
