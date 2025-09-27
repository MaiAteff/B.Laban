import React from "react";
const LocationMap: React.FC = () => {
    return (
        <div className="w-full">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3452.0551206110936!2d31.321436074822486!3d30.09260767489932!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583f982c8aa3cd%3A0xfa9e5f456ee01e17!2sB%20Laban!5e0!3m2!1sen!2seg!4v1758921119557!5m2!1sen!2seg" width="100%" height={450} style={{border: 0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
    );
};

export default LocationMap;
