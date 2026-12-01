import { useState } from "react";

const SubmitPage = () => {
    
    const [formData, setFormData] = useState({
        name: "",
        country: "",
        location: "",
        recommendation: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData ((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Recommendation submitted! Thank you!");
    };

    return (
        <main>
            <div className="container">
                <div className="header">
                    <div className="header-text">
                        <h1>Submit a Recommendation</h1>
                        <p><strong>Share a Place Worth Visiting </strong></p>
                        <p>Help future travelers discover destinations by sharing a quick recommendation. Skip the travel blog and get straight to the good stuff.</p>
                    </div>
                    <img src="/images/ireland-cliffsmoher.jpg" alt="Image of Cliffs of Moher, Ireland" />
                </div>

                <form className="form" onSubmit={handleSubmit}>
                    <label className="required">Your Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                    <label className="required">Country</label>
                    <input type="text" name="country" value={formData.country} onChange={handleChange} required />
                    <label>Location Name</label>
                    <input type="text" name="location" value={formData.location} onChange={handleChange} />
                    <label>Recommendation</label>
                    <textarea name="recommendation" value={formData.recommendation} onChange={handleChange} maxLength="200" rows="4" />
                    <button type="submit">Submit</button>
                </form>
            </div>
        </main>
    );
};

export default SubmitPage;