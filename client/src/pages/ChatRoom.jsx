import { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { getSocket } from '../utils/socket';
import {
  formatMessageTime,
  getInitials,
  groupMessagesByDate,
} from '../utils/chatHelpers';

const ChatRoom = () => {
  const { userId } = useParams();
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [partner, setPartner] = useState(null);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [live, setLive] = useState(false);
  const [sending, setSending] = useState(false);
  const bottomRef = useRef(null);

  const addMessage = useCallback(
    (message) => {
      const senderId = String(message.sender._id);
      const receiverId = String(message.receiver._id);
      const isRelevant =
        (senderId === userId && receiverId === String(user._id)) ||
        (senderId === String(user._id) && receiverId === userId);

      if (isRelevant) {
        setMessages((prev) => {
          const exists = prev.some((m) => m._id === message._id);
          return exists ? prev : [...prev, message];
        });
      }
    },
    [userId, user._id]
  );

  const fetchMessages = useCallback(
    async (silent = false) => {
      if (!silent) setRefreshing(true);
      try {
        const [msgRes, userRes] = await Promise.all([
          api.get(`/messages/${userId}`),
          api.get(`/users/${userId}`),
        ]);
        setMessages(msgRes.data);
        setPartner(userRes.data);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [userId]
  );

  useEffect(() => {
    setLoading(true);
    fetchMessages(true);
  }, [fetchMessages]);

  useEffect(() => {
    const socket = getSocket();
    if (!socket) return;

    const onConnect = () => setLive(true);
    const onDisconnect = () => setLive(false);
    const onMessage = (message) => addMessage(message);

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('receive_message', onMessage);

    if (socket.connected) setLive(true);

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('receive_message', onMessage);
    };
  }, [addMessage]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!content.trim() || sending) return;

    const text = content.trim();
    setContent('');
    setSending(true);

    try {
      const { data } = await api.post('/messages', { receiverId: userId, content: text });
      addMessage(data);
    } catch {
      setContent(text);
    } finally {
      setSending(false);
    }
  };

  const grouped = groupMessagesByDate(messages);

  if (loading) {
    return (
      <div className="chat-room-panel">
        <div className="page-loading">Loading chat...</div>
      </div>
    );
  }

  return (
    <div className="chat-room-panel">
      <header className="chat-room-topbar">
        <Link to="/chat" className="btn btn-icon chat-back-btn" aria-label="Back">
          ←
        </Link>

        <div className={`chat-partner-avatar avatar-${partner?.role}`}>
          {getInitials(partner?.fullName)}
        </div>

        <div className="chat-partner-info">
          <h2>{partner?.fullName}</h2>
          <p>
            {partner?.course} · {partner?.role}
            <span className={`live-dot${live ? ' online' : ''}`}>
              {live ? ' · Online' : ''}
            </span>
          </p>
        </div>

        <div className="chat-topbar-actions">
          <Link to={`/profile/${userId}`} className="btn btn-icon" title="View profile">
            👤
          </Link>
          <button
            type="button"
            className={`btn btn-icon refresh-btn${refreshing ? ' spinning' : ''}`}
            onClick={() => fetchMessages()}
            disabled={refreshing}
            title="Refresh"
            aria-label="Refresh"
          >
            ↻
          </button>
        </div>
      </header>

      <div className="chat-thread">
        {messages.length === 0 ? (
          <div className="chat-thread-empty">
            <div className="chat-thread-empty-icon">👋</div>
            <h3>Say hello to {partner?.fullName?.split(' ')[0]}!</h3>
            <p>Start the conversation with a friendly message.</p>
          </div>
        ) : (
          grouped.map((item) =>
            item.type === 'date' ? (
              <div key={item.key} className="chat-date-divider">
                <span>{item.label}</span>
              </div>
            ) : (
              <div
                key={item.key}
                className={`chat-msg ${
                  String(item.data.sender._id) === String(user._id) ? 'sent' : 'received'
                }`}
              >
                <div className="chat-msg-bubble">
                  <p>{item.data.content}</p>
                  <span>{formatMessageTime(item.data.createdAt)}</span>
                </div>
              </div>
            )
          )
        )}
        <div ref={bottomRef} />
      </div>

      <form className="chat-composer" onSubmit={handleSend}>
        <input
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={`Message ${partner?.fullName?.split(' ')[0]}...`}
        />
        <button
          type="submit"
          className="btn btn-send"
          disabled={!content.trim() || sending}
          aria-label="Send message"
        >
          {sending ? '…' : '➤'}
        </button>
      </form>
    </div>
  );
};

export default ChatRoom;
