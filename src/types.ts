export type Role = 'Administrateur'|'Directeur général'|'Responsable commercial'|'Responsable des achats'|'Gestionnaire de stock'|'Caissier'|'Comptable'|'Responsable logistique'|'Client';
export type Status = 'Actif'|'Inactif';
export interface User {id:string;name:string;email:string;username:string;password:string;role:Role;locationId?:string;active:boolean}
export interface Category {id:string;name:string;description:string;active:boolean}
export interface Product {id:string;ref:string;name:string;description:string;categoryId:string;unit:string;purchasePrice:number;salePrice:number;minimum:number;active:boolean}
export interface Location {id:string;code:string;name:string;address:string;manager:string;active:boolean}
export interface Stock {productId:string;locationId:string;physical:number;reserved:number}
export interface Customer {id:string;code:string;name:string;type:'Particulier'|'Professionnel';phone:string;email:string;address:string;commune:string;joined:string;active:boolean}
export interface Supplier {id:string;code:string;name:string;contact:string;phone:string;email:string;address:string;type:string;active:boolean;productIds:string[]}
export interface Line {productId:string;qty:number;unitPrice:number;received?:number}
export type PurchaseStatus='Brouillon'|'En attente de validation'|'Validée'|'Partiellement réceptionnée'|'Réceptionnée'|'Annulée';
export interface Purchase {id:string;ref:string;supplierId:string;date:string;due:string;lines:Line[];status:PurchaseStatus}
export type TransferStatus='Brouillon'|'En attente de validation'|'Expédié'|'En transit'|'Partiellement réceptionné'|'Réceptionné'|'Annulé';
export interface Transfer {id:string;ref:string;from:string;to:string;date:string;manager:string;lines:Line[];status:TransferStatus}
export interface Sale {id:string;ref:string;date:string;locationId:string;customerId?:string;lines:Line[];subtotal:number;tax:number;total:number;method:string}
export type OrderStatus='En attente'|'Confirmée'|'En préparation'|'Prête'|'En livraison'|'Livrée'|'Annulée';
export interface Order {id:string;ref:string;date:string;customerId:string;lines:Line[];total:number;status:OrderStatus;paymentStatus:string;paymentMethod:string;address:string}
export interface Payment {id:string;ref:string;sourceId:string;customerId?:string;amount:number;method:string;date:string;status:string}
export interface Delivery {id:string;ref:string;orderId:string;customerId:string;address:string;manager:string;due:string;date?:string;status:string}
export interface Expense {id:string;ref:string;label:string;category:string;amount:number;currency:'CDF'|'USD';date:string;locationId?:string;manager:string}
export interface Movement {id:string;ref:string;productId:string;locationId:string;type:string;qty:number;date:string;user:string;reason:string}
export interface Activity {id:string;date:string;user:string;action:string;module:string;description:string;ref:string}
export interface Settings {company:string;address:string;phone:string;email:string;currency:'CDF'|'USD';exchangeRate:number;taxRate:number;lowStock:number}
export interface DB {users:User[];categories:Category[];products:Product[];locations:Location[];stock:Stock[];customers:Customer[];suppliers:Supplier[];purchases:Purchase[];transfers:Transfer[];sales:Sale[];orders:Order[];payments:Payment[];deliveries:Delivery[];expenses:Expense[];movements:Movement[];activities:Activity[];settings:Settings}
