export interface Client {
    id: string;
    name: string;
    legalName: string;
    taxId: string;
    contactEmail: string;
    contactPhone: string;
    timezone: String;
    active: boolean;
    createdAt: Date;
    createdBy: string;
    updatedAt: Date;
    updatedBy: string;
}