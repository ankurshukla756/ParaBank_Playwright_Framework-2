import { faker } from '@faker-js/faker';

export type RegistrationData = {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  ssn: string;
  username: string;
  password: string;
};

export function createRegistrationData(): RegistrationData {
  const unique = `${Date.now()}${faker.number.int({ min: 100, max: 999 })}`;
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    address: faker.location.streetAddress(),
    city: faker.location.city(),
    state: faker.location.state({ abbreviated: true }),
    zipCode: faker.location.zipCode('#####'),
    phone: faker.phone.number({ style: 'national' }).replace(/\D/g, '').slice(0, 10),
    ssn: faker.string.numeric(9),
    username: `qa_${unique}`,
    password: `Pw@${faker.string.alphanumeric(10)}9`
  };
}
