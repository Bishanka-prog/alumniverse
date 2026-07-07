import { Outlet, useParams } from 'react-router-dom';
import ChatList from '../pages/ChatList';

const MessagesLayout = () => {
  const { userId } = useParams();

  return (
    <div className="messages-page">
      <aside className={`messages-sidebar${userId ? ' hide-mobile' : ''}`}>
        <ChatList />
      </aside>
      <section className={`messages-main${!userId ? ' hide-mobile' : ''}`}>
        <Outlet />
      </section>
    </div>
  );
};

export default MessagesLayout;
