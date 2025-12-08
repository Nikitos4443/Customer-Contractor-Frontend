import type { UserRoles } from '../types';

export type DateTime = string;

export type SortBy = 'created_at' | 'name' | 'price';

export type SortDirection = 'asc' | 'desc';

export interface UserModel {
    id: string;
    email: string;
    firstname: string;
    lastname: string;
    username: string;
    role: UserRoles;
}

export interface UpdateUserInput {
    username?: string;
    firstname?: string;
    lastname?: string;
    password?: string;
}

export interface LoginModel {
    token: string;
}

export interface LoginInput {
    email: string;
    password: string;
}

export interface RegisterInput {
    email: string;
    username: string;
    firstname: string;
    lastname: string;
    password: string;
    confirmPassword: string;
    role: UserRoles;
}

export interface AddSkillsInput {
    skillNames: string[];
}

export type OrderStatus =
    | 'closed'
    | 'completed'
    | 'inprogress'
    | 'new'
    | 'open';


export interface CategoryModel {
    id: number;
    name: string;
}

export interface CreateOrderModel {
    id: number;
    name: string;
    description: string;
    price: number;
    deadline?: DateTime;
    category_id: number;
    status: OrderStatus;
}

export interface GetOrdersModel {
    id: number;
    name: string;
    description: string;
    price: number;
    status: OrderStatus;
    deadline?: DateTime;
    category: CategoryModel;
    customer: UserModel;
}

export interface PaginatedOrdersModel {
    items: GetOrdersModel[];
    limit: number;
    page: number;
    total: number;
    totalPages: number;
}

export interface CreateOrderInput {
    name: string;
    description: string;
    price: number;
    category_id: number;
    deadline?: DateTime;
}

export interface GetOrdersInput {
    page?: number;
    limit?: number;
    search?: string;
    category_id?: number;
    minPrice?: number;
    maxPrice?: number;
    sortBy?: SortBy;
    sortDirection?: SortDirection;
}

export interface GetSubmissionModel {
    id: number;
    orderId: number;
    status: string;
    content: string;
    contractorId: number;
    contractorFirstName: string;
    contractorLastName: string;
    contractorEmail: string;
}

export interface CreateSubmissionModel {
    id: number;
    fileName: string;
    userId: number;
}

export interface CreateSubmissionInput {
    orderId: number;
    fileName: string;
    comment: string;
}

export interface AcceptSubmissionInput {
    submissionId: number;
    userRatingValue: number;
}

export type TransactionType = 'freeze' | 'refund' | 'release';

export interface OrderPaymentModel {
    id: number;
    type: TransactionType;
    order: GetOrdersModel;
}

export interface OrderPaymentInput {
    orderId: number;
}

export interface ReleaseInput {
    orderId: number;
}

export interface RefundInput {
    orderId: number;
}

export interface ApplicationModel {
    id: number;
    orderId: number;
    status: string;
    contractorId: number;
    contractorFirstName: string;
    contractorLastName: string;
    contractorEmail: string;
}

export interface CreateApplicationInput {
    comment: string | undefined;
    orderId: number;
}

export interface VerifyEmailInput {
    code: string;
}

export interface SendResetPasswordLinkInput {
    email: string;
}


export interface VerifyResetPasswordInput {
    "token": string,
    "password": string,
    "confirmPassword": string
}


export interface AcceptApplicationInput {
    applicationId: number;
}

export interface CreateComplaintInput {
    orderId: number;
    text: string;
}