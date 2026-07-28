import type { Request, Response, NextFunction } from 'express';
import * as contactService from '../services/contactService';

export async function submitContact(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      res.status(400).json({
        success: false,
        error: 'All fields are required',
        statusCode: 400,
      });
      return;
    }

    await contactService.createContactMessage({ name, email, subject, message });
    res.json({ success: true, data: { message: 'Message sent successfully' } });
  } catch (err) {
    next(err);
  }
}
