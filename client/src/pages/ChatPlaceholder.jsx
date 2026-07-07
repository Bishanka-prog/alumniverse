import { Link } from 'react-router-dom';

const ChatPlaceholder = () => {
  return (
    <div className="chat-placeholder">
      <div className="chat-placeholder-visual">
        <span className="chat-placeholder-icon">💬</span>
        <span className="chat-placeholder-ring" />
      </div>
      <h2>Your Messages</h2>
      <p>Pick a conversation from the list or connect with someone from your college.</p>
      <Link to="/directory" className="btn btn-primary">
        Browse Directory
      </Link>
    </div>
  );
};

export default ChatPlaceholder;
