function About(){
    return(
        <section className="about-page">
            <div className="about-card">
                <h1> About Hemavision</h1>
                <p>
                    Hemavision is a senior capstone project that brings blood pathology to AI-assisted blood cell classification.
                    Our website comines image uploads, model predictions, and visual explanations to help pathologists explore results and see which areas
                    of an image influence the models prediction. The web interface also brings a way of reviewing results and tracking past runs.
                    Hemavision aims to make the process as simple and intuitive as possible.
                </p>
            </div>
            <div className="team-card">
                <h1>Meet our Team</h1>
                <div className="grid">
                    <div className="team-info">
                        <h3>Ananda Shrestha</h3>
                        <p>Model Lead</p>
                    </div>
                    <div className="team-info">
                        <h3>Breana Sinipete</h3>
                        <p>Explainability Lead</p>
                    </div>
                    <div className="team-info">
                        <h3>Lainey Brekken</h3>
                        <p>Backend Lead</p>
                    </div>
                    <div className="team-info">
                        <h3>Dylan Gomez</h3>
                        <p>Frontend Lead</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;