import react, { useEffect, useState } from "react";
import "./DataFetch.css";
const DataFetch = () => {
  //constant variables
  const limit = 2;

  //states
  const [fetchedData, setFetchedData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    fetchApi();
  }, []);

  const fetchApi = async () => {
    try {
      const res = await fetch(`https://dummyjson.com/recipes`);
      const data = await res.json();
      console.log(data.recipes);
      setFetchedData(data.recipes);
      setFilteredData(data.recipes.slice(0, 2));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    function handleScrollEvent() {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
        console.log("you're at the bottom of the page");

        setFilteredData((prevData) => {
          const start = prevData.length;
          const end = start + limit;

          if (start >= fetchedData.length) return prevData;

          const nextItems = fetchedData.slice(start, end);
          return [...prevData, ...nextItems];
        });
      }
    }

    window.addEventListener("scroll", handleScrollEvent);

    return () => {
      window.removeEventListener("scroll", handleScrollEvent);
    };
  }, [fetchedData]);

  return (
    <div className="recipes">
      {filteredData.map((item) => (
        <div key={item.id} className="recipe-item">
          <h1>{item.name}</h1>
          <p>{item.instructions}</p>
          <img src={item.image} alt="" />
        </div>
      ))}
    </div>
  );
};
export default DataFetch;
