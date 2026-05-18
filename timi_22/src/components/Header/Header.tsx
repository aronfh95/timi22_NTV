import { Link } from "react-router-dom";
import "./styles.css";

export default function Header() {
  return (
    <div className="header">
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/V%C3%ADsir_2025.svg/330px-V%C3%ADsir_2025.svg.png%22"
        height={40}
      ></img>
      <nav>
        <Link className="link" to="/">
          Heim
        </Link>
        <Link className="link" to="/posts">
          Allir póstar
        </Link>
      </nav>
    </div>
  );
}
