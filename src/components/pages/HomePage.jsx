import { Link } from 'react-router';
import recommendationsData from "../../data/recommendations.json";

const HomePage = () => {
    const recommendations = [...recommendationsData];

    const latestRecommendations = recommendations.slice(-3);

    return (
        <main>
            <div className="main-content">
                <h1>Bright Eyed Traveling</h1>
                <p>
                    Browse real recommendations from travelers and share your own favorite destinations.
                </p>
            </div>
            <div className="latest-recommendations">
                <h2>Latest Recommendations</h2>

                <div className="latest-recommendation-cards">
                    {latestRecommendations.map((recommendation, index) => (
                        <div className="latest-recommendation-card" key={index}>
                            <h3>{recommendation.name} | {" "}
                                {recommendation.location} | {" "}
                                {recommendation.country}</h3>
                            <p>{recommendation.recommendation}</p>
                        </div>
                    ))} 
                </div>
                </div>
            <div className="why-choose-BET">
                <h2>Why Bright Eyed Traveling?</h2>
                <p>No endless travel blogs. Skip the life story and get straight to the recommendation.</p>
                <p>Real traveler suggestions. Recommendations come from people who have actually visited.</p>
                <p>Build your own adventure. Use recommendations as inspiration, not a step-by-step itinerary.</p>
            </div>
        </main>
    );
};

export default HomePage;