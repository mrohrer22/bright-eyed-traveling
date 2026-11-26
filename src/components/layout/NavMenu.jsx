import { Link } from 'react-router-dom';

const NavMenu = () => {
    return (
        <nav>
            <ul className="nav-menu">
                <li>
                    <Link className="link" to="/">
                        Home
                    </Link>
                </li>
                {/* <li> Commenting out until other pages are setup
                    <Link className="link" to="/recommendations">
                        Recommendations
                    </Link>
                </li>
                <li>
                    <Link className="link" to="/submit">
                        Submit Recommendation
                    </Link>
                </li>
                <li>
                    <Link className="link" to="/about">
                        About
                    </Link>
                </li> */}
            </ul>
        </nav>
    );
};

export default NavMenu;