
import React, { useState, useCallback, useRef } from 'react';
import type { ChangeEvent } from 'react';
import type { FormData, DateFieldName } from './types';
import { initialFormData } from './constants';
import { downloadAsWord, printDocument } from './utils/documentGenerator';
import FormSection from './components/FormSection';
import FormInput from './components/FormInput';
import FormTextarea from './components/FormTextarea';
import ActionButton from './components/ActionButton';
import Preview from './components/Preview';
import FormDateInput from './components/FormDateInput';
import DatePickerModal from './components/DatePickerModal';

const App: React.FC = () => {
    const [formData, setFormData] = useState<FormData>(initialFormData);
    const [showPreview, setShowPreview] = useState<boolean>(false);
    const previewRef = useRef<HTMLDivElement>(null);

    const [datePickerState, setDatePickerState] = useState<{
        isOpen: boolean;
        target: DateFieldName | null;
    }>({ isOpen: false, target: null });

    const handleInputChange = useCallback((e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }, []);

    const openDatePicker = (target: DateFieldName) => {
        setDatePickerState({ isOpen: true, target });
    };

    const handleDateSelect = (date: Date) => {
        if (datePickerState.target) {
            const formattedDate = date.toISOString().split('T')[0];
            setFormData(prev => ({ ...prev, [datePickerState.target!]: formattedDate }));
        }
        setDatePickerState({ isOpen: false, target: null });
    };

    const closeDatePicker = () => {
        setDatePickerState({ isOpen: false, target: null });
    };

    const handlePreview = useCallback(() => {
        const willShow = !showPreview;
        setShowPreview(willShow);
        if (willShow) {
            setTimeout(() => {
                previewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
    }, [showPreview]);

    const handleDownload = useCallback(() => {
        downloadAsWord(formData);
    }, [formData]);

    const handlePrint = useCallback(() => {
        printDocument(formData);
    }, [formData]);

    const handleReset = useCallback(() => {
        if (window.confirm('모든 입력 내용이 삭제됩니다. 정말 다시 작성하시겠습니까?')) {
            setFormData(initialFormData);
            setShowPreview(false);
            alert('폼이 초기화되었습니다.');
        }
    }, []);

    return (
        <div className="bg-gray-50 min-h-screen font-sans text-gray-800 p-4 sm:p-6 md:p-8">
            <div className="max-w-4xl mx-auto">
                <header className="text-center mb-8">
                    <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">배송지연 사유서 생성기</h1>
                    <p className="text-gray-600 mt-2">내부용 배송지연 사유서를 손쉽게 생성하고 관리하세요.</p>
                </header>

                <main className="bg-white p-6 sm:p-8 rounded-xl shadow-lg border border-gray-200">
                    <FormSection title="정보 입력">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormDateInput label="작성일" name="writeDate" value={formData.writeDate} onClick={() => openDatePicker('writeDate')} />
                            <FormInput label="멤버스 관리번호" name="orderNum" placeholder="멤버스 관리번호를 입력하세요" value={formData.orderNum} onChange={handleInputChange} />
                            <FormInput label="고객명" name="customerName" placeholder="고객명을 입력하세요" value={formData.customerName} onChange={handleInputChange} />
                            <FormDateInput label="원래 배송예정일" name="originalDate" value={formData.originalDate} onClick={() => openDatePicker('originalDate')} />
                            <FormDateInput label="변경된 배송예정일" name="newDate" value={formData.newDate} onClick={() => openDatePicker('newDate')} />
                            <FormInput label="담당자" name="manager" placeholder="담당자명을 입력하세요" value={formData.manager} onChange={handleInputChange} />
                        </div>
                        <div className="grid grid-cols-1 gap-6 mt-6">
                            <FormTextarea label="지연 원인" name="reason" placeholder="지연 원인을 입력하세요" value={formData.reason} onChange={handleInputChange} />
                            <FormTextarea label="상세 내용" name="details" placeholder="상세 내용을 입력하세요" value={formData.details} onChange={handleInputChange} rows={4} />
                        </div>
                    </FormSection>

                    <div className="flex flex-wrap justify-center gap-4 mt-8 border-t border-gray-200 pt-6">
                        <ActionButton onClick={handlePreview} variant="primary">
                            {showPreview ? '미리보기 닫기' : '미리보기'}
                        </ActionButton>
                        <ActionButton onClick={handleDownload} variant="secondary">워드 파일 다운로드</ActionButton>
                        <ActionButton onClick={handlePrint} variant="secondary">인쇄/PDF 저장</ActionButton>
                        <ActionButton onClick={handleReset} variant="danger">다시 작성</ActionButton>
                    </div>
                </main>

                {showPreview && (
                    <div ref={previewRef}>
                        <Preview formData={formData} />
                    </div>
                )}

            </div>

            <DatePickerModal
                isOpen={datePickerState.isOpen}
                onClose={closeDatePicker}
                onSelect={handleDateSelect}
                value={datePickerState.target ? formData[datePickerState.target] : ''}
            />
        </div>
    );
};

export default App;