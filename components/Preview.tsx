import React from 'react';
import type { FormData } from '../types';
import { generateHtmlContent } from '../utils/documentGenerator';

interface PreviewProps {
    formData: FormData;
}

const Preview: React.FC<PreviewProps> = ({ formData }) => {
    const previewContent = generateHtmlContent(formData, true);

    return (
        <div className="mt-10 p-6 sm:p-8 bg-white rounded-xl shadow-lg border border-gray-200" aria-live="polite">
            <h2 className="text-2xl font-bold text-gray-800 border-b-2 border-gray-200 pb-3 mb-6">미리보기</h2>
            <div className="text-black" dangerouslySetInnerHTML={{ __html: previewContent }} />
        </div>
    );
};

export default Preview;