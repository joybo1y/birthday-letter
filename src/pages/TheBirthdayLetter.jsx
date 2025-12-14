import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 

function TheBirthdayLetter() {
    const navigate = useNavigate();
    const [popupImage, setPopupImage] = useState(null);

    const openPopup = (imageSrc) => {
        setPopupImage(imageSrc);
    };

    const closePopup = () => {
        setPopupImage(null);
    };

    return (
        <div className="app">
            <div className="paper">
                <div className="letter">
                    <p>Hi, happy birthday cantikk!</p>
                    <p>
                        You are amazing for being able to hold on and survive thir far. Please remember that u're always valuable to the people around you, including me hehe. Let go of ur sadness, ur self doubt, and all the insecurities that try to make you forget how special you are.
                    </p>
                    <p>
                        You are beautiful in your own way, just as YOU ARE. I hope good things will always surround u, guide your steps, and bring warmth to ur days. I love u, and I will always be here for u.
                    </p>
                    <p style={{ textAlign: "right" }}>sending all my love,</p>
                    <p style={{ textAlign: "right" }}>joyboy</p>
                </div>
            </div>

            <div className="title">
                <p>anything else</p>
            </div>
            <div className="img-btn">
                <button className="img-button" onClick={() => openPopup("img/us.jpg")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">elizabeth with her monsters</span>
                </button>
                <button className="img-button" onClick={() => openPopup("img/usus.jpg")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">romeo n juliet</span>
                </button>
            </div>

            <div className="img-btn">
                <button className="img-button" onClick={() => openPopup("img/sorry.png")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">im sorry</span>
                </button>
                <button className="img-button" onClick={() => openPopup("img/wish.png")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">wishes</span>
                </button>
            </div>

            <button className="btn" onClick={() => navigate("/")}>
                That's It!
            </button>

            {popupImage && (
                <div className="popup-overlay" onClick={closePopup}>
                    <div className="popup-content" onClick={(e) => e.stopPropagation()}>
                        <img src={popupImage} alt="Popup" className="popup-image" />
                        <button className="close-btn" onClick={closePopup}>X</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default TheBirthdayLetter;
