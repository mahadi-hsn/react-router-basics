import { use } from "react";
import User from "../User/User.jsx";

const User2 = ({userPromise}) => {
    const userData = use(userPromise);
    console.log(userData);
    return (
        <div>
            {userData.map(user => <User key={user.id} user={user}></User>)}
        </div>
    );
};

export default User2;
