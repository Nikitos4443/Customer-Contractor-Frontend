export const ALL_QUERY_KEYS = {
    USERS_GET_CURRENT_USER: 'users/get_current_user',
    USERS_FIND_ALL_USERS: 'users/find_all_users',
    USERS_REGISTER_USER: 'users/register_user',
    USERS_LOGIN_USER: 'users/login_user',
    USERS_LOGOUT_USER: 'users/logout_user',
    USERS_ADD_SKILLS_TO_USER: 'users/add_skills_to_user',

    ORDERS_GET_ORDERS: 'orders/get_orders',
    ORDERS_GET_RECOMMENDED_ORDERS: 'orders/get_recommended_orders',
    ORDERS_CREATE_ORDER: 'orders/create_order',
    ORDERS_DELETE_ORDER: 'orders/delete_order',
    ORDERS_APPROVE_ORDER: 'orders/approve_order',
    ORDERS_GENERATE_EMBEDDINGS: 'orders/generate_embeddings',
    CATEGORIES_GET_CATEGORIES: 'categories/get_categories',

    APPLICATIONS_CREATE_APPLICATION: 'applications/create_application',
    APPLICATIONS_ACCEPT_APPLICATION: 'applications/accept_application',
    APPLICATIONS_GET_BY_ORDER: 'applications/get_by_order',

    SUBMISSIONS_CREATE_SUBMISSION: 'submissions/create_submission',
    SUBMISSIONS_ACCEPT_SUBMISSION: 'submissions/accept_submission',
    SUBMISSIONS_REJECT_SUBMISSION: 'submissions/reject_submission',
    SUBMISSIONS_GET_BY_ORDER: 'submissions/get_by_order',

    PAYMENTS_FREEZE_MONEY: 'payments/freeze_money',
    PAYMENTS_REFUND_MONEY: 'payments/refund_money',
};