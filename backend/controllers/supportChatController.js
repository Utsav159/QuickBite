import SupportMessage from '../models/SupportMessage.js';

export const getSupportHistory = async (req, res) => {
  try {
    const query = req.user.role === 'admin'
      ? {}
      : { conversationId: req.user._id.toString() };

    const messages = await SupportMessage.find(query)
      .populate('sender', 'name email role')
      .sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const sendSupportMessage = async (req, res) => {
  try {
    const { text, conversationId } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ message: 'Message text is required' });
    }

    const safeText = text.trim();
    const currentUserId = req.user._id.toString();
    const targetConversationId = req.user.role === 'admin' && conversationId
      ? conversationId
      : currentUserId;

    const message = await SupportMessage.create({
      conversationId: targetConversationId,
      sender: req.user._id,
      senderRole: req.user.role,
      text: safeText,
      recipient: null,
    });

    const populatedMessage = await SupportMessage.findById(message._id)
      .populate('sender', 'name email role');

    res.status(201).json(populatedMessage);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
