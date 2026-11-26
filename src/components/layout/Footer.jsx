const Footer = () => {
    let thisYear = new Date().getFullYear();

    return (
        <footer>
            {/* Add image */}
            <div>&copy; {thisYear} Bright Eyed Traveling</div>
        </footer>
    );
};

export default Footer;