const Footer = () => {
    let thisYear = new Date().getFullYear();

    return (
        <footer>
            <div className="footer-content">
                <img className="footer-image" src="/images/logo.png" alt="BET Logo" />
                <p className="copyright">&copy; {thisYear} Bright Eyed Traveling</p>
            </div>
        </footer>
    );
};

export default Footer;