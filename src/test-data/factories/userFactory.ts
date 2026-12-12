/* generates unique data (signup, checkout and so on)*/

import { faker } from '@faker-js/faker';

export type Title = 'Mr' | 'Mrs';          // only these two values are allowed

export interface DateOfBirth {
    day: string;     // '1' to '31'
    month: string;   // 'January' to 'December'
    year: string;    // e.g. '1990'
}

export interface Address {
    firstName: string;
    lastName: string;
    company: string;
    address: string;
    address2: string;
    country: string;
    state: string;
    city: string;
    zipcode: string;
    mobileNumber: string;
}

export interface User {
    name: string;
    email: string;

    title: Title;
    password: string;
    dateOfBirth: DateOfBirth;
    address: Address;
}

export function createUser(overrides: Partial<User> = {}): User {
    const dob = faker.date.birthdate({ mode: 'age', min: 18, max: 60 });

    return {
        title: faker.helpers.arrayElement<Title>(['Mr', 'Mrs']),   // picks one at random
        name: faker.person.fullName(),
        email: `qa_${Date.now()}_${faker.string.alphanumeric(6)}@example.com`,
        password: faker.internet.password({ length: 12 }),
        dateOfBirth: {
            day: String(dob.getDate()),
            month: dob.toLocaleString('en-US', { month: 'long' }),
            year: String(dob.getFullYear()),
        },
        address: {
            firstName: faker.person.firstName(),
            lastName: faker.person.lastName(),
            company: faker.company.name(),
            address: faker.location.streetAddress(),
            address2: faker.location.secondaryAddress(),
            country: 'United States',   // must match an option in the dropdown
            state: faker.location.state(),
            city: faker.location.city(),
            zipcode: faker.location.zipCode('#####'),
            mobileNumber: faker.string.numeric(10),
        },

        ...overrides,
    };
}