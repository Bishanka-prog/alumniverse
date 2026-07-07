import Message from '../models/Message.js';
import User from '../models/User.js';

export const getConversations = async (req, res) => {
  try {
    const userId = req.user._id;

    const messages = await Message.aggregate([
      {
        $match: {
          $or: [{ sender: userId }, { receiver: userId }],
        },
      },
      { $sort: { createdAt: -1 } },
      {
        $group: {
          _id: {
            $cond: [
              { $eq: ['$sender', userId] },
              '$receiver',
              '$sender',
            ],
          },
          lastMessage: { $first: '$$ROOT' },
          unreadCount: {
            $sum: {
              $cond: [
                {
                  $and: [
                    { $eq: ['$receiver', userId] },
                    { $eq: ['$read', false] },
                  ],
                },
                1,
                0,
              ],
            },
          },
        },
      },
      { $sort: { 'lastMessage.createdAt': -1 } },
    ]);

    const partnerIds = messages.map((m) => m._id);
    const partners = await User.find({ _id: { $in: partnerIds } })
      .select('fullName photo role course')
      .populate('college', 'name');

    const partnerMap = Object.fromEntries(partners.map((p) => [p._id.toString(), p]));

    const conversations = messages.map((m) => ({
      partner: partnerMap[m._id.toString()],
      lastMessage: m.lastMessage,
      unreadCount: m.unreadCount,
    }));

    res.json(conversations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMessages = async (req, res) => {
  try {
    const partnerId = req.params.userId;
    const userId = req.user._id;

    const partner = await User.findById(partnerId);
    if (!partner) {
      return res.status(404).json({ message: 'User not found' });
    }

    const myCollege = req.user.college?._id?.toString() || req.user.college?.toString();
    const partnerCollege = partner.college?.toString();

    if (myCollege !== partnerCollege) {
      return res.status(403).json({ message: 'Cannot chat with users outside your college' });
    }

    const messages = await Message.find({
      $or: [
        { sender: userId, receiver: partnerId },
        { sender: partnerId, receiver: userId },
      ],
    })
      .sort({ createdAt: 1 })
      .populate('sender', 'fullName photo')
      .populate('receiver', 'fullName photo');

    await Message.updateMany(
      { sender: partnerId, receiver: userId, read: false },
      { read: true }
    );

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const { receiverId, content } = req.body;

    if (!receiverId || !content?.trim()) {
      return res.status(400).json({ message: 'Receiver and content are required' });
    }

    const receiver = await User.findById(receiverId);
    if (!receiver) {
      return res.status(404).json({ message: 'User not found' });
    }

    const myCollege = req.user.college?._id?.toString() || req.user.college?.toString();
    const receiverCollege = receiver.college?.toString();

    if (myCollege !== receiverCollege) {
      return res.status(403).json({ message: 'Cannot chat with users outside your college' });
    }

    const message = await Message.create({
      sender: req.user._id,
      receiver: receiverId,
      content: content.trim(),
    });

    const populated = await Message.findById(message._id)
      .populate('sender', 'fullName photo')
      .populate('receiver', 'fullName photo');

    const io = req.app.get('io');
    const populatedJson = populated.toObject ? populated.toObject() : populated;
    const receiverRoom = String(receiverId);
    const senderRoom = String(req.user._id);

    io?.to(receiverRoom).emit('receive_message', populatedJson);
    io?.to(senderRoom).emit('receive_message', populatedJson);
    io?.to(receiverRoom).emit('conversation_updated');
    io?.to(senderRoom).emit('conversation_updated');

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
