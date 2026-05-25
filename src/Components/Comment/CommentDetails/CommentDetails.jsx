import { useLoaderData, useNavigate } from "react-router";

const CommentDetails = () => {
    const commentDetails = useLoaderData();
    const {id , name , email , body} = commentDetails;
    const commentStyle = {
        width: "40%",
        border: "2px solid teal",
        borderRadius: '10px',
        margin: "20px",
        padding: "20px",
        textAlign: "center"
    }

    const navigate = useNavigate();

    return (
        <div>
            <h1>Comment Details</h1>
            <div style={commentStyle}>
                <h5>{id}</h5>
                <h2>{name}</h2>
                <h4>{email}</h4>
                <p>{body}</p>
                <button onClick={() => navigate(-1)}>Go Back</button>
            </div>
        </div>
    );
};

export default CommentDetails;