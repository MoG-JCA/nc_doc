
import React from 'react';

interface FormDateInputProps {
    label: string;
    name: string;
    value: string;
    onClick: () => void;
    placeholder?: string;
}

const FormDateInput: React.FC<FormDateInputProps> = ({ label, name, value, onClick, placeholder = 'YYYY-MM-DD' }) => {
    return (
        <div className="w-full">
            <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <button
                type="button"
                id={name}
                name={name}
                onClick={onClick}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm text-left flex justify-between items-center placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            >
                <span className={value ? 'text-gray-800' : 'text-gray-400'}>
                    {value || placeholder}
                </span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm10 5H4v8h12V7z" clipRule="evenodd" />
                </svg>
            </button>
        </div>
    );
};

export default FormDateInput;
