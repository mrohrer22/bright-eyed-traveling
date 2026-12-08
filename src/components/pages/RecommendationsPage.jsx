import { useEffect, useState } from "react";
import PageHeading from "../layout/PageHeading";
import starterRecommendations from "../../recommendations/recommendations.json";
import RecommendationCard from "../../recommendations/RecommendationCard";
import SearchBar from "../../recommendations/SearchBar";

const RecommendationsPage = () => {
    
    const [recommendations, setRecommendations] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const storedRecommendations =
            JSON.parse(localStorage.getItem("recommendations")) || [];

        setRecommendations([
            ...storedRecommendations,
            ...starterRecommendations,
        ]);
    }, []);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    }

    const filteredRecommendations = 
        recommendations.filter((recommendation) =>
            recommendation.country
                .toLowerCase()
                .includes(searchTerm.toLowerCase())
        );
    return (
        <main>
            <PageHeading title="Recommendations" subtitle="Find Your Next Adventure" description="Browse recommendations from travelers around the world. Search by country and discover places worth visiting without reading through lengthy travel blogs." />
            <SearchBar searchTerm={searchTerm} handleSearchChange={handleSearchChange} />
            <div className="recommendations">
                {filteredRecommendations.length > 0 ? (
                    filteredRecommendations.map((recommendation, index) => (
                        <RecommendationCard
                            key={index}
                            recommendation={recommendation}
                        />
                    ))
                ) : (
                    <p className="empty-state">No recommendations found for "{searchTerm}".</p>
                )}
            </div>
        </main>
    );
};

export default RecommendationsPage;