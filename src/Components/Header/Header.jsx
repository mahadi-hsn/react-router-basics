import { NavLink } from "react-router";
import "./header.css";

const Header = () => {
  return (
    <div>
      <h2>This is header</h2>
      <NavLink to="/home">Home</NavLink>
      <NavLink to="/mobile">Mobile</NavLink>
      <NavLink to="/laptop">Laptop</NavLink>
      <NavLink to="/user">User</NavLink>
      <NavLink to="/user2">User2</NavLink>
      <NavLink to="/posts">Posts</NavLink>
      <NavLink to="/comments">Comments</NavLink>
    </div>
  );
};

export default Header;
<h2>This is header</h2>;
