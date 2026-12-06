import Message from '../models/Message.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const submitMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !name.trim() || !email || !EMAIL_REGEX.test(email.trim()) || !message || !message.trim()) {
      return res.status(400).json({
        message: 'Please provide your name, a valid email address, and a message.',
      });
    }

    const saved = await Message.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: (subject || 'Portfolio Inquiry').trim(),
      message: message.trim(),
    });

    res.status(201).json({
      message: 'Thank you! Your message has been received.',
      id: saved._id,
    });
  } catch (error) {
    next(error);
  }
};
