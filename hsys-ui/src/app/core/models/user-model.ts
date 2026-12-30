export interface User {
    id: string;
    username: string;
    mail: string;
    phone: string;
    active: boolean;
    createdAt: Date;
    createdBy: string;
    updatedAt: Date;
    updatedBy: string;
    lastLogin?: Date;
}