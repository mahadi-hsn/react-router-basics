import { Suspense, useState } from "react";
import { useNavigate } from "react-router";
import ShowDetails from "../ShowDetails/ShowDetails";

const Comment = ({ comment }) => {
  const { id, name } = comment;
  const [showDetails, setShowDetails] = useState(false);
  
  const commentStyle = {
    border: "2px solid teal",
    borderRadius: "10px",
    margin: "20px",
    padding: "20px",
    textAlign: "center",
  };

  const navigate = useNavigate();

  const detailPromise = fetch(
    `https://jsonplaceholder.typicode.com/comments/${id}`,
  ).then((res) => res.json());

  return (
    <div style={commentStyle}>
      <h3>{id}</h3>
      <h2>{name}</h2>
      {/* <Link to={`/comments/${id}`}>See Details</Link> */}
      <button onClick={() => navigate(`/comments/${id}`)}>See Details</button>
      <button onClick={() => setShowDetails(!showDetails)}>
        {showDetails ? "Hide" : "Show"} Details
      </button>

      {showDetails && (
        <Suspense fallback={<span>Loading...</span>}>
          <ShowDetails detailPromise={detailPromise}></ShowDetails>
        </Suspense>
      )}
    </div>
  );
};

export default Comment;
