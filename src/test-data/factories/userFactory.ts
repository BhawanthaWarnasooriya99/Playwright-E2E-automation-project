/* generates unique data (signup, checkout and so on)*/

import { faker } from '@faker-js/faker';

export interface User {
    name: string;
    email: string;
    password: string;
    // add address, mobile and so on later
}

export function createUser(overrides: Partial<User> = {}): User {
    return {
        name: faker.person.fullName(),
        email: `qa_${Date.now()}_${faker.string.alphanumeric(6)}@example.com`,
        password: faker.internet.password({ length: 12 }),
        ...overrides,
    };
}