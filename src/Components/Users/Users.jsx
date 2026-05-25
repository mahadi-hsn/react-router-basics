import { useLoaderData } from "react-router";

const Users = () => {

    const userData = useLoaderData();
    console.log(userData);

    return (
        <div>
            <h2>This is user</h2>
        </div>
    );
};

export default Users;