import { faker } from '@faker-js/faker';

export interface User {
    name: string;
    email: string;
}

// Creates a new user with a unique email on every call,
// so tests can run in parallel across browsers without clashing.
export function createUser(overrides: Partial<User> = {}): User {
    return {
        name: faker.person.fullName(),
        email: `qa_${Date.now()}_${faker.string.alphanumeric(6)}@example.com`,
        ...overrides,
    };
}
