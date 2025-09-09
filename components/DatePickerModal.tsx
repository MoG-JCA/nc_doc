
import React, { useState, useMemo, useEffect } from 'react';

interface DatePickerModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSelect: (date: Date) => void;
    value: string; // YYYY-MM-DD
}

const DatePickerModal: React.FC<DatePickerModalProps> = ({ isOpen, onClose, onSelect, value }) => {
    const initialDate = useMemo(() => (value && !isNaN(new Date(value).getTime()) ? new Date(value) : new Date()), [value]);
    const [currentDate, setCurrentDate] = useState(initialDate);

    useEffect(() => {
        if (isOpen) {
            setCurrentDate(value && !isNaN(new Date(value).getTime()) ? new Date(value) : new Date());
        }
    }, [isOpen, value]);

    if (!isOpen) return null;

    const changeMonth = (offset: number) => {
        setCurrentDate(prev => {
            const newDate = new Date(prev);
            newDate.setDate(1); // Avoid issues with months having different numbers of days
            newDate.setMonth(newDate.getMonth() + offset);
            return newDate;
        });
    };

    const handleDayClick = (day: number) => {
        const selected = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
        onSelect(selected);
    };

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const monthName = currentDate.toLocaleString('default', { month: 'long' });
    
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const blanks = Array(firstDayOfMonth).fill(null);
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    const today = new Date();
    const selectedDate = value && !isNaN(new Date(value).getTime()) ? new Date(value) : null;

    const renderDays = () => {
        return days.map(day => {
            const isToday = today.getFullYear() === year && today.getMonth() === month && today.getDate() === day;
            const isSelected = selectedDate && selectedDate.getFullYear() === year && selectedDate.getMonth() === month && selectedDate.getDate() === day;
            
            let dayClasses = "w-10 h-10 flex items-center justify-center rounded-full cursor-pointer transition-colors";
            if (isSelected) {
                dayClasses += " bg-blue-600 text-white font-bold";
            } else if (isToday) {
                dayClasses += " bg-blue-100 text-blue-700";
            } else {
                dayClasses += " hover:bg-gray-100";
            }

            return (
                <div key={day} className={dayClasses} onClick={() => handleDayClick(day)}>
                    {day}
                </div>
            );
        });
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="date-picker-title">
            <div className="bg-white rounded-lg shadow-xl p-4 w-full max-w-xs" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-4">
                    <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-gray-100" aria-label="Previous month">&lt;</button>
                    <div id="date-picker-title" className="font-semibold text-lg">{`${monthName} ${year}`}</div>
                    <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-gray-100" aria-label="Next month">&gt;</button>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-sm">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => <div key={day} className="font-medium text-gray-500">{day}</div>)}
                    {blanks.map((_, i) => <div key={`blank-${i}`}></div>)}
                    {renderDays()}
                </div>
                 <div className="mt-4 text-right">
                    <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Close</button>
                </div>
            </div>
        </div>
    );
};

export default DatePickerModal;
