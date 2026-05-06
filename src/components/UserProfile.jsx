import React from "react";

function UserProfile({ prop, state }) {
    return (
        <>
            <div className="mainContainer">
                <div className="imgContainer">
                    <img src={prop?.picture?.medium} alt="userImage" srcSet={prop.picture.medium} className="image-magnify-hover" />
                </div>
                <div className="descContainer">
                    <div className="desc">
                        <p className="userName">
                            {prop.name.title} {prop.name.first} {prop.name.last}
                        </p>
                        <p className="gender">Gender: {prop.gender}</p>
                        <p className="dob">DOB: {new Date(prop.dob.date).toLocaleDateString()}</p>
                        <p className="email">Email: {prop.email}</p>
                        <p className="phone">phone: {prop.phone}</p>
                        <p className="address">
                            Address: {prop.location.street.number}, {prop.location.street.name},{prop.location.city}, {prop.location.country}
                        </p>
                    </div>
                </div>
            </div>
            <div className="disclaimer">
                <p>This is a Random user Generate card.</p>
                <p> We do not claim the accuracy or authenticity of any information displayed on the card</p>
                <button className="reloadBtn" onClick={() => state((prev) => prev + 1)}>
                    <svg style={{ width: "25px" }} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                        <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
                        <g id="SVGRepo_iconCarrier">
                            <path d="M19 13.5C19 17.6421 15.6421 21 11.5 21C7.35786 21 4 17.6421 4 13.5C4 9.35786 7.35786 6 11.5 6H20M20 6L17 3M20 6L17 9" stroke="#000000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                        </g>
                    </svg>
                </button>
            </div>
        </>
    );
}

export default UserProfile;
