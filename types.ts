
export type DateFieldName = 'writeDate' | 'originalDate' | 'newDate';

export interface FormData {
  writeDate: string;
  orderNum: string;
  customerName: string;
  originalDate: string;
  newDate: string;
  reason: string;
  details: string;
  manager: string;
}