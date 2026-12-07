import { useEffect, useState } from "react";
import starterRecommendations from "../../data/recommendations.json";

const RecommendationsPage = () => {
    
    const [recommendations, setRecommendations] = useState([]);

    useEffect(() => {
        const storedRecommendations =
            JSON.parse(localStorage.getItem("recommendations")) || [];

        setRecommendations([
            ...storedRecommendations,
            ...starterRecommendations,
        ]);
    }, []);

    return (
        <main>
            <div className="heading">
                <h1>Recommendations</h1>
                <p><strong>Find Your Next Adventure</strong></p>
                <p>Browse recommendations from travelers around the world. Search by country and discover places worth visiting without reading through lengthy travel blogs.</p>
            </div>
            <div className="search-bar">
                {/* search bar section */}
            </div>
            <div className="recommendations">
                {recommendations.map((recommendation, index) => (
                    <div className="recommendation-card" key={index}>
                        <h3>{recommendation.name} | {recommendation.location} | {recommendation.country}</h3>
                        <p>{recommendation.recommendation}</p>
                    </div>
                ))}
            </div>
        </main>
    );
};

export default RecommendationsPage;