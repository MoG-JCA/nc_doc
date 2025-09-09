
import React from 'react';

interface FormSectionProps {
    title: string;
    children: React.ReactNode;
}

const FormSection: React.FC<FormSectionProps> = ({ title, children }) => {
    return (
        <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-700 border-b-2 border-gray-200 pb-2 mb-6">{title}</h2>
            {children}
        </div>
    );
};

export default FormSection;
