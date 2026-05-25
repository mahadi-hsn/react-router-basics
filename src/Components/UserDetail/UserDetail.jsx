import { useLoaderData } from "react-router";

const UserDetail = () => {

    const userData = useLoaderData();
    console.log(userData);
    return (
        <div>
            <h3>User Details</h3>
        </div>
    );
};

export default UserDetail;