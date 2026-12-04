import type {DB} from './types';
export const money=(n:number,currency:string='CDF')=>new Intl.NumberFormat('fr-FR',{style:'currency',currency,maximumFractionDigits:currency==='CDF'?0:2}).format(n);
export const date=(s:string)=>new Intl.DateTimeFormat('fr-FR',{dateStyle:'medium'}).format(new Date(s));
export const productName=(db:DB,id:string)=>db.products.find(x=>x.id===id)?.name??'Produit supprimé';
export const locationName=(db:DB,id:string)=>db.locations.find(x=>x.id===id)?.name??'—';
export function downloadCSV(filename:string,rows:object[]){if(!rows.length)return;const records=rows as Record<string,unknown>[];const keys=Object.keys(records[0]);const quote=(v:unknown)=>`"${String(v??'').replaceAll('"','""')}"`;const content='\ufeff'+[keys.map(quote).join(';'),...records.map(r=>keys.map(k=>quote(r[k])).join(';'))].join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type:'text/csv;charset=utf-8'}));a.download=filename;a.click();URL.revokeObjectURL(a.href);}
