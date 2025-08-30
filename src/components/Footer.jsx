import React from 'react';
import EmailButton from "./EmailButton.jsx";

const Footer = () => {
    return (
        <footer className="row align-items-center">
            <p className="text-center pt-2">© 2025 My Website </p>
            <div className="offset-2 col-1 btn btn-danger">
                <EmailButton/>
            </div>
        </footer>
    );
};

export default Footer;