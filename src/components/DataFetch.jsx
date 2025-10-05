import react, { useEffect, useState, useMemo } from "react";
import "./DataFetch.css";
import ScrollDetector from "./ScrollDetector";
import { fetchRecepieApi } from "../services/services"

const DataFetch = () => {
  // To show 5 items per page.
  const limit = 5;

  //states
  const [fetchedData, setFetchedData] = useState([]);
  const [page, setPage] = useState(0);


  useEffect(() => {
    fetchApi()
  }, [page]);

  const fetchApi = async () => {
    const data = await fetchRecepieApi({ limit, skip: page * limit });
    data.recipes != null && 25 > fetchedData.length && setFetchedData([...fetchedData, ...data.recipes]);
  };

  const onScrollToBottom = () => {
    setPage((prevPage) => {
      return prevPage + 1
    })
  }

  return (
    <ScrollDetector onScrollToBottom={onScrollToBottom}>
      <div className="recipes">
        {fetchedData.map((item) => (
          <div key={item.id} className="recipe-item">
            <h1>{item.name}</h1>
            <p>{item.instructions}</p>
            <img src={item.image} alt="" />
          </div>
        ))}
      </div>
    </ScrollDetector>
  );
};

export default DataFetch;
