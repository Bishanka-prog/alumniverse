import { useState, useEffect, useCallback } from 'react';
import { NavLink } from 'react-router-dom';
import api from '../api/axios';
import { getSocket } from '../utils/socket';
import { formatChatTime, getInitials } from '../utils/chatHelpers';

const ChatList = () => {
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [live, setLive] = useState(false);
  const [search, setSearch] = useState('');

  const fetchConversations = useCallback(async (silent = false) => {
    if (!silent) setRefreshing(true);
    try {
      const { data } = await api.get('/messages/conversations');
      setConversations(data);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchConversations();
  }, [fetchConversations]);

  useEffect(() => {
    const socket = getSocket();
    if (!socket) return;

    const onConnect = () => setLive(true);
    const onDisconnect = () => setLive(false);
    const onUpdate = () => fetchConversations(true);

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('receive_message', onUpdate);
    socket.on('conversation_updated', onUpdate);

    if (socket.connected) setLive(true);

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('receive_message', onUpdate);
      socket.off('conversation_updated', onUpdate);
    };
  }, [fetchConversations]);

  const filtered = conversations.filter(({ partner }) =>
    partner.fullName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="messages-list">
      <div className="messages-list-header">
        <div className="messages-list-title">
          <h1>Messages</h1>
          <span className={`live-pill${live ? ' online' : ''}`}>
            {live ? 'Live' : 'Offline'}
          </span>
        </div>
        <button
          type="button"
          className={`btn btn-icon refresh-btn${refreshing ? ' spinning' : ''}`}
          onClick={() => fetchConversations()}
          disabled={refreshing}
          title="Refresh"
          aria-label="Refresh"
        >
          ↻
        </button>
      </div>

      <div className="messages-search">
        <span className="messages-search-icon">⌕</span>
        <input
          type="text"
          placeholder="Search conversations..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="messages-list-body">
        {loading ? (
          <div className="messages-loading">
            {[1, 2, 3].map((i) => (
              <div key={i} className="conversation-skeleton" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="messages-empty">
            <p>{search ? 'No matches found' : 'No conversations yet'}</p>
            {!search && (
              <NavLink to="/directory" className="messages-empty-link">
                Start chatting →
              </NavLink>
            )}
          </div>
        ) : (
          filtered.map(({ partner, lastMessage, unreadCount }) => (
            <NavLink
              key={partner._id}
              to={`/chat/${partner._id}`}
              className={({ isActive }) =>
                `conversation-card${isActive ? ' active' : ''}${unreadCount > 0 ? ' unread' : ''}`
              }
            >
              <div className={`conversation-avatar avatar-${partner.role}`}>
                {getInitials(partner.fullName)}
              </div>
              <div className="conversation-body">
                <div className="conversation-top">
                  <strong>{partner.fullName}</strong>
                  <div className="conversation-meta-right">
                    <span className="conversation-time">
                      {formatChatTime(lastMessage.createdAt)}
                    </span>
                    {unreadCount > 0 && (
                      <span className="conversation-unread">{unreadCount}</span>
                    )}
                  </div>
                </div>
                <div className="conversation-bottom">
                  <p>{lastMessage.content}</p>
                  <span className={`badge badge-${partner.role} badge-sm`}>
                    {partner.role}
                  </span>
                </div>
              </div>
            </NavLink>
          ))
        )}
      </div>
    </div>
  );
};

export default ChatList;
