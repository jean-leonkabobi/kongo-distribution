import type {DB} from './types';
import {initialData} from './seed';
export const STORAGE_KEY='kongo-distribution-erp-v1';
export function loadDB():DB{try{const raw=localStorage.getItem(STORAGE_KEY);if(!raw)return structuredClone(initialData);const saved=JSON.parse(raw) as Partial<DB>;if(!saved.products||!saved.users||!saved.stock)return structuredClone(initialData);return {...structuredClone(initialData),...saved};}catch{return structuredClone(initialData);}}
export function saveDB(data:DB){localStorage.setItem(STORAGE_KEY,JSON.stringify(data));}
export function resetDB(){localStorage.removeItem(STORAGE_KEY);return structuredClone(initialData);}
