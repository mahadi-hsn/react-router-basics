import { Link } from "react-router";

const User = ({user}) => {
    console.log(user);

    const userStyle = {
        border: "2px solid teal",
        margin: "15px",
        padding: "15px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center"
    }
    return (
        <div style={userStyle}>
            <h1>{user.name}</h1>
            <p>{user.email}</p>
            <p>{user.phone}</p>
            <Link>
            <button>Show Details</button>
            </Link>
        </div>
    );
};

export default User;