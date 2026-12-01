const AboutPage = () => {
    return (
        <main>
            <section className="about-section">
            <div className="about-me">
                <h2>About Me</h2>
                <p>Hi, I'm Megan, the creator of Bright Eyed Traveling. 
                I'm a software development student with a passion for learning, problem-solving, and building applications that make everyday tasks easier. </p>
                <p>Bright Eyed Traveling was inspired by a frustration I've experienced while planning trips: finding useful recommendations often means sorting through pages of travel blogs, social media posts, and personal stories before finding the information you're actually looking for.</p>
            </div>
                <img className="me-image" src="/images/about-me.JPG" alt="Image of Me" />
            </section>
            <div className="origin-story">
                <p><strong>The name Bright Eyed comes from something my grandfather used to say: </strong></p>
                <p><em>"You're so full of sh*t, your eyes are brown."</em></p>
                <p>While it always got a laugh, it also inspired the idea behind this project. Bright Eyed Traveling is designed to help travelers cut through the noise and get straight to useful recommendations from real people.</p>
                <p>As both a traveler and a developer, I wanted to create a platform that helps people spend less time researching and more time planning the adventures that matter to them. This project also serves as an opportunity for me to continue growing my skills in React, JavaScript, user-centered design, and front-end development.</p>
            </div>
            <section className="my-travels">
                <div className="thank-you">
                    <p><strong>Thanks for visiting Bright Eyed Traveling, and safe travels wherever your next adventure takes you! ✈️</strong></p>
                </div>
                <div className="travel-images">
                    <img className="utah-delicate" src="/images/utah-delicate.jpg" alt="Me walking to Delicate Arch, Utah" />
                    <img className="ireland-gc-wc" src="/images/ireland-gc-wc.JPG" alt="Image of Me with my friend in the Giant's Causeway" />
                    <img className="utah-canyonlands" src="/images/utah-canyonlands.jpg" alt="Image of Me with my friend in the Canyonlands, Utah" />
                </div>
            </section>
        </main>
    )
}

export default AboutPage;