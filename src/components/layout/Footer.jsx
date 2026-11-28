const Footer = () => {
    let thisYear = new Date().getFullYear();

    return (
        <footer>
            <img className="footer-image" src="/images/logo.png" alt="BET Logo" />
            <div className="copyright">&copy; {thisYear} Bright Eyed Traveling</div>
        </footer>
    );
};

export default Footer;