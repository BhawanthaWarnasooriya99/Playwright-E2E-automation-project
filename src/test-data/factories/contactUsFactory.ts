import { faker } from "@faker-js/faker";
import path from 'path';

export interface ContactUsMessage {
    name: string;
    email: string;
    subject: string;
    message: string;
    filePath: string;
}

// file attached to the contact us form
const UPLOAD_FILE = path.join(__dirname, '../files/contact-upload.txt');


export function createContactMessage(overrides: Partial<ContactUsMessage> = {}): ContactUsMessage {

    return {
        name: faker.person.fullName(),
        email: `qa_${Date.now()}_${faker.string.alphanumeric(6)}@example.com`,
        subject: faker.lorem.sentence(4),
        message: faker.lorem.paragraph(),
        filePath: UPLOAD_FILE,


        ...overrides,
    };
}