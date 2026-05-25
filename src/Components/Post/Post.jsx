import { Link } from "react-router";

const Post = ({ post }) => {
  const { id, title } = post;

  const postStyle = {
    border: "2px solid teal",
    margin: "15px",
    padding: "15px",
    textAlign: "center",
  };
  return (
    <div style={postStyle}>
      <h5>{id}</h5>
      <h3>{title}</h3>
      <Link to={`/posts/${id}`}>
      Show Details
      </Link>
    </div>
  );
};

export default Post;
