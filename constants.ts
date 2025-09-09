
import type { FormData } from './types';

const getTodayDateString = (): string => {
    const today = new Date();
    return today.toISOString().split('T')[0];
};

export const initialFormData: FormData = {
    writeDate: getTodayDateString(),
    orderNum: '',
    customerName: '',
    originalDate: '',
    newDate: '',
    reason: '',
    details: '',
    manager: '',
};

export const PRODUCT_NAME = '2025년 네이처셀멤버스';
