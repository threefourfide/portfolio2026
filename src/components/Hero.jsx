
import React from 'react';

export default function Hero() {
    return (
        <section className="hero" id="about">
            <div className="hero-copy">
                <h1>
                    FIDELIS
                    <br />
                    MAGLAQUE
                </h1>

                <h3>IT Intern</h3>

                <p>
                    A fourth-year IT student specializing in Mobile and Web
                    Application with basic knowledge and a foundation in
                    front-end and back-end development, and strong
                    communication skills.
                </p>

                <p>
                    Driven to expand IT industry knowledge, adapt to team
                    needs, and contribute to real-world IT projects while
                    enhancing both professional and technical skills.
                </p>

                <p>
                    My main goal is to contribute my current skills to the
                    company and further expand my technical knowledge,
                    in preparation for greater responsibilities in the future.
                </p>

                <a href="#contact" className="outline">
                    contact me
                </a>
            </div>

            <img
                className="portrait"
                src="./images/portrait.jpg"
                alt="Portfolio portrait"
            />
        </section>
    );
}
