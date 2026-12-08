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
import Create from "./components/Create";
// import DownloadReport from "./components/DownloadReport";
import Log from "./components/Log";
import About from "./components/About";

function App(){

  // {page !== "login" &&   }
  const [results, setResults] = useState(null); // prediction from image Upload and setResults updates this
  const [image, setImage] = useState(null);
  const [page, setPage] = useState("login"); // Current page
  const [uploadKey, setUploadKey] = useState(0);
  const [selectedRun, setSelectedRun] = useState(null);

  function handleLoop(){ // Resets so its less one dimensional
    setImage(null);
    setResults(null);
    setUploadKey((previousKey) => previousKey + 1);
  }

  function handleOpenRun(run){ // history page to past run
    setSelectedRun(run);
    setPage("analysis");
  }

  return(
    <div className="app">
      <Header setPage={setPage} />

      <main> 
        {page === "analysis" && ( // Main Page Code
          <>
        <ImageUpload 
        key={uploadKey}
        setResults={setResults} 
        setImage={setImage} 
        />

        {!results && <WaitingCard/>}
        {image && ( // Changed to this so it only changes the look of the screen after someone uploads an image
          <>
          
          <CellCard image={image} results={results} />

          {results && (
            <ReviewerFeedback 
              key={results.run_id}
              runID={results.run_id}
              onFeedbackSaved={handleLoop}
            />
          )}
              </>
            )}
          </>
        )}

        {page === "login" && (
          <Login 
              onLoginSuccess={() => setPage("analysis")} 
              onRequestAccess={() => setPage("create")}
          />
        )}
        {page === "create" && (
          <Create
            onAccountCreated={() => setPage("login")}
            onBack={() => setPage("login")}
          />
        )}
        {page === "history" && <Log />}
        {page === "about" && <About />}
      </main>

      {page !== "login" && page !== "create" && <Footer />}
    </div>
  );
}

export default App;