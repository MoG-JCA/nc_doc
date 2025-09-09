
import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'danger';

interface ActionButtonProps {
    onClick: () => void;
    children: React.ReactNode;
    variant?: ButtonVariant;
}

const ActionButton: React.FC<ActionButtonProps> = ({ onClick, children, variant = 'primary' }) => {
    const baseClasses = "px-6 py-2.5 font-semibold text-white rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-transform transform hover:scale-105";

    const variantClasses = {
        primary: "bg-blue-600 hover:bg-blue-700 focus:ring-blue-500",
        secondary: "bg-green-600 hover:bg-green-700 focus:ring-green-500",
        danger: "bg-gray-600 hover:bg-gray-700 focus:ring-gray-500",
    };

    return (
        <button onClick={onClick} className={`${baseClasses} ${variantClasses[variant]}`}>
            {children}
        </button>
    );
};

export default ActionButton;
