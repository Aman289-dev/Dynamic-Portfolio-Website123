import ContactMessage from '../models/ContactMessage';

interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function createContactMessage(input: ContactInput): Promise<void> {
  await ContactMessage.create(input);
}
