
import type { FormData } from '../types';
import { PRODUCT_NAME } from '../constants';

const escapeHtml = (unsafe: string): string => {
    return unsafe
         .replace(/&/g, "&amp;")
         .replace(/</g, "&lt;")
         .replace(/>/g, "&gt;")
         .replace(/"/g, "&quot;")
         .replace(/'/g, "&#039;");
};

const getSanitizedData = (data: FormData) => {
    const placeholder = '____________________';
    return {
        writeDate: escapeHtml(data.writeDate || placeholder),
        orderNum: escapeHtml(data.orderNum || placeholder),
        productName: escapeHtml(PRODUCT_NAME),
        customerName: escapeHtml(data.customerName || placeholder),
        originalDate: escapeHtml(data.originalDate || placeholder),
        newDate: escapeHtml(data.newDate || placeholder),
        reason: escapeHtml(data.reason || placeholder).replace(/\n/g, '<br>'),
        details: escapeHtml(data.details || placeholder).replace(/\n/g, '<br>'),
        manager: escapeHtml(data.manager || placeholder),
    };
};

export const generateHtmlContent = (data: FormData, isPreview: boolean = false): string => {
    const d = getSanitizedData(data);

    const tableClass = isPreview
        ? 'w-full border-collapse border border-gray-400 my-4 text-sm'
        : 'width: 100%; border-collapse: collapse; margin: 20px 0; font-size: 10pt;';
    const thClass = isPreview
        ? 'border border-gray-300 p-2 text-left bg-gray-100 font-semibold'
        : 'border: 1px solid #333; padding: 8px; text-align: left; background-color: #f5f5f5; font-weight: bold; width: 25%;';
    const tdClass = isPreview
        ? 'border border-gray-300 p-2 text-left text-black'
        : 'border: 1px solid #333; padding: 8px; text-align: left;';
    const h1Class = isPreview
        ? 'text-center text-2xl font-bold mb-6'
        : 'text-align: center; margin-bottom: 30px; font-size: 18pt;';
    const h2Class = isPreview
        ? 'text-xl font-semibold mt-6 mb-2'
        : 'font-size: 14pt; margin-top: 20px;';
    const pStrongClass = isPreview ? 'font-semibold' : 'font-weight: bold;';
    const reasonBoxClass = isPreview 
        ? 'border border-gray-200 p-3 mt-2 bg-gray-50 rounded min-h-[4rem]' 
        : 'border: 1px solid #ddd; padding: 10px; margin: 10px 0; min-height: 50px;';

    const tableStyle = isPreview ? '' : `style="${tableClass}"`;
    const thStyle = isPreview ? '' : `style="${thClass}"`;
    const tdStyle = isPreview ? '' : `style="${tdClass}"`;

    return `
        <h1 class="${h1Class}" ${isPreview ? '' : 'style="text-align: center; font-size: 18pt;"'}>배송지연 사유서 (내부용)</h1>
        <h2 class="${h2Class}" ${isPreview ? '' : 'style="font-size: 14pt;"'}>기본 정보</h2>
        <table class="${isPreview ? tableClass : ''}" ${tableStyle}>
            <tbody>
                <tr><th class="${isPreview ? thClass : ''}" ${thStyle}>항목</th><th class="${isPreview ? thClass : ''}" ${thStyle}>내용</th></tr>
                <tr><td class="${isPreview ? tdClass : ''}" ${tdStyle}>작성일</td><td class="${isPreview ? tdClass : ''}" ${tdStyle}>${d.writeDate}</td></tr>
                <tr><td class="${isPreview ? tdClass : ''}" ${tdStyle}>멤버스 관리번호</td><td class="${isPreview ? tdClass : ''}" ${tdStyle}>${d.orderNum}</td></tr>
                <tr><td class="${isPreview ? tdClass : ''}" ${tdStyle}>상품명</td><td class="${isPreview ? tdClass : ''}" ${tdStyle}>${d.productName}</td></tr>
                <tr><td class="${isPreview ? tdClass : ''}" ${tdStyle}>고객명</td><td class="${isPreview ? tdClass : ''}" ${tdStyle}>${d.customerName}</td></tr>
                <tr><td class="${isPreview ? tdClass : ''}" ${tdStyle}>원래 배송예정일</td><td class="${isPreview ? tdClass : ''}" ${tdStyle}>${d.originalDate}</td></tr>
                <tr><td class="${isPreview ? tdClass : ''}" ${tdStyle}>변경된 배송예정일</td><td class="${isPreview ? tdClass : ''}" ${tdStyle}>${d.newDate}</td></tr>
            </tbody>
        </table>
        <h2 class="${h2Class}" ${isPreview ? '' : 'style="font-size: 14pt;"'}>지연 사유</h2>
        <p><strong class="${pStrongClass}">원인:</strong></p>
        <div class="${reasonBoxClass}">${d.reason}</div>
        <p class="mt-4"><strong class="${pStrongClass}">상세 내용:</strong></p>
        <div class="${reasonBoxClass}">${d.details}</div>
        <h2 class="${h2Class}" ${isPreview ? '' : 'style="font-size: 14pt;"'}>담당자 정보</h2>
        <table class="${isPreview ? tableClass : ''}" ${tableStyle}>
            <tbody>
                <tr><th class="${isPreview ? thClass : ''}" ${thStyle}>항목</th><th class="${isPreview ? thClass : ''}" ${thStyle}>내용</th></tr>
                <tr><td class="${isPreview ? tdClass : ''}" ${tdStyle}>담당자</td><td class="${isPreview ? tdClass : ''}" ${tdStyle}>${d.manager}</td></tr>
                <tr><td class="${isPreview ? tdClass : ''}" ${tdStyle}>작성일</td><td class="${isPreview ? tdClass : ''}" ${tdStyle}>${d.writeDate}</td></tr>
            </tbody>
        </table>
    `;
};


export const downloadAsWord = (data: FormData): void => {
    try {
        const content = generateHtmlContent(data);
        const htmlContent = `
            <html xmlns:o="urn:schemas-microsoft-com:office:office"
                  xmlns:w="urn:schemas-microsoft-com:office:word"
                  xmlns="http://www.w3.org/TR/REC-html40">
            <head>
                <meta charset="UTF-8">
                <title>배송지연 사유서</title>
                <style>
                    @page Section1 {size:8.5in 11.0in; margin:0.7in 0.8in 0.7in 0.8in;}
                    div.Section1 {page:Section1;}
                    body {font-family: '맑은고딕', 'Malgun Gothic', sans-serif; font-size: 10pt;}
                </style>
            </head>
            <body>
                <div class="Section1">${content}</div>
            </body>
            </html>`;
        
        const blob = new Blob([htmlContent], { type: 'application/msword' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        const fileName = data.orderNum ? `배송지연사유서_${data.orderNum}.doc` : `배송지연사유서_${new Date().toISOString().split('T')[0]}.doc`;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        alert('Word 문서가 다운로드되었습니다.');
    } catch (error) {
        alert('다운로드 중 오류가 발생했습니다. 인쇄/PDF 저장 기능을 사용해주세요.');
        console.error('Download error:', error);
    }
};

export const printDocument = (data: FormData): void => {
    try {
        const content = generateHtmlContent(data);
        const printWindow = window.open('', '_blank');
        if (printWindow) {
            printWindow.document.write(`
                <html>
                <head>
                    <title>인쇄 - 배송지연 사유서</title>
                    <style>
                        body { font-family: '맑은고딕', 'Malgun Gothic', sans-serif; margin: 20px; }
                    </style>
                </head>
                <body>${content}</body>
                </html>
            `);
            printWindow.document.close();
            printWindow.focus();
            printWindow.print();
            printWindow.close();
        } else {
            throw new Error('Could not open print window. Please check your browser settings.');
        }
    } catch (error) {
        alert('인쇄 중 오류가 발생했습니다.');
        console.error('Print error:', error);
    }
};
