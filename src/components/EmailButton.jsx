import React from 'react';

const EmailButton = () => {
    return (
        <div>
            <a
            href="mailto:hello@example.com"
            className="block w-full max-w-xs mx-auto text-center px-6 py-3 rounded-lg bg-indigo-600 text-white
                          hover:bg-indigo-700 transition text-lg font-medium">
                Email me
            </a>
        </div>
    );
};

export default EmailButton;