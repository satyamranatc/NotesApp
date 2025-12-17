import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import TopicViewer from "./pages/TopicViewer";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/learn/:slug" element={<TopicViewer />} />
    </Routes>
  );
}

export default App;
