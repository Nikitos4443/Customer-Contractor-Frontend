export type UserRoles = 'administrator' | 'customer' | 'contractor';

export type UserInStore = {
    id: number;
    role: UserRoles;
    isActive: boolean;
}