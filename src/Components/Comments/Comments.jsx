import { useLoaderData } from "react-router";
import Comment from "../Comment/Comment";

const Comments = () => {
    const comments = useLoaderData();
    return (
        <div>
            <h1>All Comments are Here</h1>
            <div>
                {comments.map(comment => <Comment key={comment.id} comment={comment}></Comment>)}
            </div>
        </div>
    );
};

export default Comments;