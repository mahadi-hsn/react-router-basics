import { use } from "react";

const ShowDetails = ({detailPromise}) => {
    const {name , email} = use(detailPromise);

    const detailStyle = {
    border: "2px solid salmon",
    borderRadius: "10px",
    margin: "20px",
    padding: "20px",
    textAlign: "center",
  };


    return (
        <div style={detailStyle}>
            <h3>{name}</h3>
            <p>{email}</p>
        </div>
    );
};

export default ShowDetails;