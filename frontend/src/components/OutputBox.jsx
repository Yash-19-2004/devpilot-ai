import ReactMarkdown from "react-markdown";
import "../css/OutputBox.css";

function OutputBox({ aiResponse, loading }) {
  return (
    <div className="output-box">

      <div className="output-header">
        <h2>AI Response</h2>
      </div>

      <div className="output-content">

        {loading ? (

          <p>Generating...</p>

        ) : aiResponse ? (

          <ReactMarkdown>
            {aiResponse}
          </ReactMarkdown>

        ) : (

          <>
            <p>No Output Yet...</p>

            <span>
              Generate something using DevPilot AI and the response will appear here.
            </span>
          </>

        )}

      </div>

    </div>
  );
}

export default OutputBox;