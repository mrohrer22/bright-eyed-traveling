import { useState } from "react";
import PageHeading from "../layout/PageHeading";

const SubmitPage = () => {
    // Track form field values
    const [formData, setFormData] = useState({
        name: "",
        country: "",
        location: "",
        recommendation: "",
    });

    const [hasErrors, setHasErrors] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    // Validate required fields before submission
    const isValid = () => {
        return (
            formData.name.trim() !== "" &&
            formData.country.trim() !== "" &&
            formData.recommendation.trim() !== ""
        );
    };
    
    // Update form state when the user types
    const handleChange = (e) => {
        const { name, value } = e.target;
        setSubmitted(false);
        setFormData ((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    // Save recommendation to localStorage
    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!isValid()) {
        setHasErrors(true);
        return;
    }

        const existingRecommendations = JSON.parse(localStorage.getItem("recommendations") || "[]");

        const newRecommendation = {
            name: formData.name,
            country: formData.country,
            location: formData.location,
            recommendation: formData.recommendation,
        }

        existingRecommendations.push(newRecommendation);

        localStorage.setItem("recommendations",JSON.stringify(existingRecommendations));

        setFormData({
            name: "",
            country: "",
            location: "",
            recommendation: "",
        });

        setHasErrors(false);
        setSubmitted(true);
    };

    return (
        <main>
            <div className="container">
                <div className="header">
                    <PageHeading title="Submit a Recommendation" subtitle="Share a Place Worth Visiting" description="Help future travelers discover destinations by sharing a quick recommendation. Skip the travel blog and get straight to the good stuff." />
                    <img src="/images/ireland-cliffsmoher.jpg" alt="Image of Cliffs of Moher, Ireland" />
                </div>

                <form className="form" onSubmit={handleSubmit}>
                    <div className="field-group">
                        <label className="required">Your Name</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} />
                            {hasErrors && formData.name.trim() === "" && (
                                <p className="error">Name is required.</p>
                            )}
                    </div>
                    <div className="field-group">
                        <label className="required">Country</label>
                        <input type="text" name="country" value={formData.country} onChange={handleChange} />
                                {hasErrors && formData.country.trim() === "" && (
                                    <p className="error">Country is required.</p>
                                )}
                    </div>
                    <div className="field-group">
                        <label>Location Name</label>
                        <input type="text" name="location" value={formData.location} onChange={handleChange} />
                    </div>
                    <div className="field-group">
                        <label className="required">Recommendation</label>
                        <textarea name="recommendation" value={formData.recommendation} onChange={handleChange} maxLength="200" rows="4"/>
                                {hasErrors && formData.recommendation.trim() === "" && (
                                    <p className="error">Recommendation is required.</p>
                                )}
                    </div>
                    <button type="submit">Submit</button>
                </form>
                {submitted && (
                    <p className="success-message">
                        Recommendation submitted! Thank you!
                    </p>
                )}
            </div>
        </main>
    );
};

export default SubmitPage;