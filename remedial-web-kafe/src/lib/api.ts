const API_URL=import.meta.env.VITE_API_URL||'http://localhost:4000/api';
export class ApiError extends Error { status:number; errors:{field:string;message:string}[]; constructor(message:string,status:number,errors:{field:string;message:string}[]=[]){super(message);this.status=status;this.errors=errors;} }
export type KategoriMenu='Kopi'|'Non-Kopi'|'Makanan';
export interface Menu {id:number;nama:string;kategori:KategoriMenu;harga:number;stok:number}
interface Envelope<T>{success:boolean;message?:string;errors?:{field:string;message:string}[];data?:T}
async function request<T>(path:string,options:RequestInit={}):Promise<T>{
 const token=typeof localStorage!=='undefined'?localStorage.getItem('token'):null;
 const headers:Record<string,string>={'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{})};
 let response:Response;try{response=await fetch(`${API_URL}${path}`,{...options,headers:{...headers,...(options.headers as Record<string,string>||{})}});}catch{throw new ApiError('Server tidak dapat dihubungi. Pastikan API kafe berjalan.',0);}
 let body:Envelope<T>|null=null;try{body=await response.json() as Envelope<T>;}catch{body=null;}
 if(!response.ok||!body||body.success===false)throw new ApiError(body?.message??`Permintaan gagal (${response.status})`,response.status,body?.errors??[]);
 return body.data as T;
}
export const listMenu=()=>request<Menu[]>('/menu');
export const createMenu=(input:Omit<Menu,'id'>)=>request<Menu>('/menu',{method:'POST',body:JSON.stringify(input)});
export const updateMenu=(id:number,input:Omit<Menu,'id'>)=>request<Menu>(`/menu/${id}`,{method:'PUT',body:JSON.stringify(input)});
export const deleteMenu=(id:number)=>request<void>(`/menu/${id}`,{method:'DELETE'});
export {API_URL};
