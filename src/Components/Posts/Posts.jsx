import { useLoaderData } from "react-router";
import Post from "../Post/Post";

const Posts = () => {
    const postData = useLoaderData();
    return (
        <div>
            <h3>My Posts</h3>
            <div>
                {postData.map(post => <Post key={post.id} post={post}></Post>)}
            </div>
        </div>
    );
};

export default Posts;