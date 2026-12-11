import '@testing-library/jest-dom';

jest.mock(
    '@inertiajs/react',
    () => {
        const React = require('react');

        return {
            __esModule: true,
            Head: () => null,
            Link: ({ href, children, ...props }: any) =>
                React.createElement('a', { href, ...props }, children),
            router: {
                get: jest.fn(),
                post: jest.fn(),
                put: jest.fn(),
                patch: jest.fn(),
                delete: jest.fn(),
            },
            usePoll: jest.fn(),
            usePage: jest.fn(() => ({
                props: {
                    auth: {
                        user: {
                            name: 'Admin User',
                            email: 'admin@example.com',
                            role: 'admin',
                        },
                    },
                },
            })),
            useForm: jest.fn((initialData: Record<string, unknown>) => ({
                data: initialData,
                errors: {},
                processing: false,
                setData: jest.fn(),
                setError: jest.fn(),
                clearErrors: jest.fn(),
                reset: jest.fn(),
                post: jest.fn(),
                put: jest.fn(),
                patch: jest.fn(),
                delete: jest.fn(),
            })),
        };
    },
    { virtual: true },
);

jest.mock('@/layouts/AdminLayout', () => ({
    __esModule: true,
    default: ({ children }: any) => <main>{children}</main>,
}));
jest.mock('@/layouts/AuthLayout', () => ({
    __esModule: true,
    default: ({ children }: any) => <main>{children}</main>,
}));
jest.mock('@/components/FlashMessages', () => ({
    __esModule: true,
    default: () => null,
}));
jest.mock('@/components/Pagination', () => ({
    __esModule: true,
    default: () => null,
}));
jest.mock('@/components/EmptyState', () => ({
    __esModule: true,
    default: ({ title, description }: any) => (
        <section>
            <h2>{title}</h2>
            {description && <p>{description}</p>}
        </section>
    ),
}));
jest.mock('@/components/PageHeader', () => ({
    __esModule: true,
    default: ({ title, action }: any) => (
        <header>
            <h1>{title}</h1>
            {action}
        </header>
    ),
}));
