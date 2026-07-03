import { useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import PromptBox from "../components/PromptBox";
import OutputBox from "../components/OutputBox";

import "../css/Home.css";

function Home() {

  const [selectedTool, setSelectedTool] = useState("Dashboard");
  const [aiResponse, setAiResponse] = useState("");

const [loading, setLoading] = useState(false);

  return (
    <>

      <Navbar />

      <div className="home-container">

        <Sidebar
          selectedTool={selectedTool}
          setSelectedTool={setSelectedTool}
        />

        <main className="workspace">

          <section className="welcome-section">

            <h1>{selectedTool}</h1>

            <p>
              Welcome to DevPilot AI. Select a tool from the sidebar
              and start improving your development workflow.
            </p>

          </section>

  <PromptBox
  selectedTool={selectedTool}
  setAiResponse={setAiResponse}
  loading={loading}
  setLoading={setLoading}
/>

  <OutputBox
  aiResponse={aiResponse}
  loading={loading}
/>

        </main>

      </div>

    </>
  );
}

export default Home;