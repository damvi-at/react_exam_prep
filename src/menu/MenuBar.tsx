import { Link, Outlet } from "react-router-dom";
function MenuBar() {
  return (
    <div>
      <div>
        <Link to="/">Ex 1</Link>
        <Link to="/ex2">Ex 2</Link>
        <Link to="/ex3">Ex 3</Link>
        <Link to="/ex4">Ex 4</Link>
        <Link to="/ex5">Ex 5</Link>
        <Link to="/ex6">Ex 6</Link>
      </div>
      <div>
        <h3>App</h3>
        <Outlet />
      </div>
    </div>
  );
}
export default MenuBar;
