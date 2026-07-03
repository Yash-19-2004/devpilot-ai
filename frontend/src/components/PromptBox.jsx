import { useState } from "react";
import api from "../services/api";
import "../css/PromptBox.css";

function PromptBox({
  selectedTool,
  setAiResponse,
  loading,
  setLoading,
}) {
  const [prompt, setPrompt] = useState("");

  const placeholders = {
    Dashboard: "Select a tool from the sidebar...",
    "Code Review": "Paste your code here for review...",
    "Bug Finder": "Paste your code and I'll find bugs...",
    "README Generator": "Describe your project...",
    "SQL Generator":
      "Example: Find all employees whose salary is greater than 50000",
    "Regex Generator": "Describe the pattern you want...",
    "API Docs": "Paste your API endpoint...",
    "Commit Message": "Describe your code changes...",
    "AI Assistant": "Ask anything about programming...",
  };

  async function handleGenerate() {
    if (!prompt.trim()) {
      alert("Please enter a prompt.");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/ai", {
        tool: selectedTool,
        prompt: prompt,
      });

      setAiResponse(res.data.response);

    } catch (error) {
      console.log(error);

      alert("Failed to generate response.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="prompt-box">

      <h2>{selectedTool}</h2>

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder={placeholders[selectedTool]}
      ></textarea>

      <button
        onClick={handleGenerate}
        disabled={loading}
      >
        {loading ? "Generating..." : "Generate"}
      </button>

    </div>
  );
}

export default PromptBox;