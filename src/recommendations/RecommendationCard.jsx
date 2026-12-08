const RecommendationCard = ({ recommendation }) => {
    return (
        <div className="recommendation-card">
            <h3>
                {recommendation.name} | {recommendation.location} | {recommendation.country}
            </h3>

            <p>{recommendation.recommendation}</p>
        </div>
    );
};

export default RecommendationCard;