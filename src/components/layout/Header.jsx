import NavMenu from './NavMenu';

const Header = () => {
    return (
        <header>
            <img className="header-image" src="/images/logo.png" alt="BET Logo" />
            <NavMenu />
        </header>
    );
};

export default Header;