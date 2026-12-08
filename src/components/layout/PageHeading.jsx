const PageHeading = ({ title, subtitle, description }) => {
    return (
        <div className="heading">
            <h1>{title}</h1>
            <p><strong>{subtitle}</strong></p>
            <p>{description}</p>
        </div>
    );
};

export default PageHeading;