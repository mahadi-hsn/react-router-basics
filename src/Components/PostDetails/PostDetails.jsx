import { useLoaderData } from "react-router";

const PostDetails = () => {
    const detail = useLoaderData();
    const {body , id} = detail;

    const detailStyle = {
        border: '2px solid yellow',
        width: '30%',
        padding: '20px',
        textAlign: 'center'
    }
    return (
        <div>
            <h3>Post Details are Here</h3>
            <div style={detailStyle}> 
                <p>{id}</p>
                <p>{body}</p>
            </div>
        </div>
    );
};

export default PostDetails;