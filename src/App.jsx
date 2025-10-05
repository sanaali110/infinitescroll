import "./App.css";
import { useEffect, useState } from "react";
import DataFetch from "./components/DataFetch";
function App() {
  return (
    <div className="App">
      <nav>
        <h1>Infinite Scroll</h1>
      </nav>
      <DataFetch />
    </div>
  );
}

export default App;
