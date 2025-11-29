export interface FormattedError {
    status: number;
    errors: string[];
}

export const parseGraphQLError = (error: any): FormattedError => {
    if (!error?.response?.errors?.length) {
        return {
            status: 500,
            errors: [error?.message || 'Невідома помилка'],
        };
    }

    const firstError = error.response.errors[0];
    const extensions = firstError?.extensions;
    const originalError = extensions?.originalError;

    const status =
        originalError?.statusCode ||
        extensions?.status ||
        extensions?.code ||
        400;

    if (originalError && Array.isArray(originalError.message)) {
        return {
            status,
            errors: originalError.message,
        };
    }

    if (originalError && typeof originalError.message === 'string') {
        return {
            status,
            errors: [originalError.message],
        };
    }

    return {
        status,
        errors: error.response.errors.map((e: any) => e.message),
    };
};