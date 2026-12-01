import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ImageUpload from "./components/ImageUpload";
import ImageComparison from "./components/ImageComparison";
import HeatmapUploader from "./components/HeatmapUploader";
import AnalysisResults from "./components/AnalysisResults";
import ReviewerFeedback from "./components/ReviewerFeedback";
import WaitingCard from "./components/WaitingCard";
import CellCard from "./components/CellCard";
import Login from "./components/Login";
// import DownloadReport from "./components/DownloadReport";
import Log from "./components/Log";
import About from "./components/About";

function App(){

  // {page !== "login" &&   }
  const [results, setResults] = useState(null); // prediction from image Upload and setResults updates this
  const [image, setImage] = useState(null);
  const [page, setPage] = useState("login"); // Current page
  return(
    <div className="app">
      <Header setPage={setPage} />

      <main> 
        {page === "analysis" && ( // Main Page Code
          <>
        <ImageUpload setResults={setResults} setImage={setImage} />

        {!results && <WaitingCard/>}
        {image && ( // Changed to this so it only changes the look of the screen after someone uploads an image
          <>
          
          <CellCard image={image} results={results} />
          <ReviewerFeedback 
            key={results?.run_id}
            runID={results?.run_id}
          
          />

              </>
            )}
          </>
        )}

        {page === "login" && <Login />}
        {page === "history" && <Log />}
        {page === "about" && <About />}
      </main>

      {page !== "login" && <Footer />}
    </div>
  );
}

export default App;