import { useState, useRef, useEffect } from 'react';
import { Search, X, ChevronDown, ChevronUp, Menu, MessageCircle } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { UserListItem } from '@/components/chatComponet/userListItem';
import NewChatModal from '@/modals/newChatModal/page';
import toast from 'react-hot-toast';
import { resetUnreadChatUser } from '@/store/Action/chatAction';

export const ChatSidebar = ({ users, activeUserId, setActiveUserId, isMobile, setSidebarOpen, setUsers }) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [userList, setUserList] = useState([]);
  const [activeUser, setActiveUser] = useState({});
  const dispatch = useDispatch();
  
  const { 
    unreadChatUser,
    intialActiveUser,
    resetActiveUser,
    setActiveUser: newActiveUser,
    messages
  } = useSelector((state) => state.chatReducer);
  
  useEffect(() => {
    const uniqueUsers = Array.from(
      new Map(users.map(user => [user.id, user])).values()
    );
    setUserList(uniqueUsers);
  }, [users]);

  useEffect(() => {
 
    setActiveUser(prev => {
      const updated = { ...prev };
      if (newActiveUser) {
        updated[newActiveUser] = true;
      }
      if (resetActiveUser) {
        updated[resetActiveUser] = false;
      }
      return updated;
    });
  }, [newActiveUser, resetActiveUser]);

  useEffect(() => {
    if (intialActiveUser && intialActiveUser.length > 0) {
      setActiveUser(prev => {
        const updated = { ...prev };
        intialActiveUser.forEach(id => {
          updated[id] = true;
        });
        return updated;
      });
    }
  }, [intialActiveUser]);

  const handleUserClick = (user) => {
    setActiveUserId(user.id);
    if (unreadChatUser[user.id]) {
      dispatch(resetUnreadChatUser(user.id));
    }
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  const [searchQuery, setSearchQuery] = useState('');
  const [filterExpanded, setFilterExpanded] = useState(false);

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (user.startupName && user.startupName.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const toggleSearch = () => {
    setSearchOpen(!searchOpen);
    if (searchOpen) {
      setSearchQuery('');
    }
  };

  return (
    <div className="w-80 h-full bg-white border-r border-gray-200 flex flex-col shadow-lg">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800">Chat</h2>
          {isMobile && (
            <button 
              onClick={() => setSidebarOpen(false)}
              className="p-2 text-gray-500 hover:text-gray-700"
            >
              <X size={20} />
            </button>
          )}
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex justify-end">
          <NewChatModal setActiveUserId={setActiveUserId} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {userList.length > 0 ? (
          userList.map(user => (
            <UserListItem
              key={user.id}
              user={user}
              isActive={activeUser[user.id] || false}
              unReadMessage={unreadChatUser[user.id] || false}
              onClick={() => handleUserClick(user)}
            />
          ))
        ) : (
          <div className="p-4 text-center text-gray-500">
            No users found
          </div>
        )}
      </div>
    </div>
  );
};





