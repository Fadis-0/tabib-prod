import React from 'react';
import { FiSearch, FiStar, FiMapPin, FiCalendar, FiClock, FiChevronDown, FiChevronUp, FiX, FiUser, FiGrid, FiList, FiArrowLeft, FiArrowRight, FiCheck, FiHeart, FiMenu, FiShield, FiAward, FiUsers, FiLayout, FiCalendar as FiCalendarDays, FiMessageSquare, FiSettings, FiLogOut, FiBriefcase, FiUserPlus, FiTrendingUp, FiEdit, FiTrash2, FiSend, FiMoreVertical, FiPhone, FiMail, FiGlobe, FiRefreshCcw, FiInbox, FiPlus, FiCheckCircle, FiXCircle, FiInfo } from 'react-icons/fi';
import { FaGoogle } from 'react-icons/fa';

type IconName = 
  // General Icons
  'search' | 'star' | 'map-pin' | 'calendar' | 'clock' | 'chevron-down' | 'chevron-up' | 'x' | 'user' | 'grid' | 'list' | 'arrow-left' | 'arrow-right' | 'check' | 'heart' | 'menu' | 'shield' | 'award' | 'users' | 'globe' | 'google' | 'inbox' | 'plus' | 'check-circle' | 'x-circle' | 'info' |
  // Dashboard Icons
  'layout-dashboard' | 'calendar-days' | 'message-square' | 'settings' | 'log-out' | 'briefcase-medical' | 'user-plus' | 'trending-up' |
  // Action Icons
  'edit' | 'trash-2' | 'send' | 'more-vertical' | 'phone' | 'mail' | 'calendar-refresh';


interface IconProps {
  name: IconName;
  className?: string;
}

const ICONS: Record<IconName, React.ElementType> = {
  search: FiSearch,
  star: FiStar,
  'map-pin': FiMapPin,
  calendar: FiCalendar,
  clock: FiClock,
  'chevron-down': FiChevronDown,
  'chevron-up': FiChevronUp,
  x: FiX,
  user: FiUser,
  grid: FiGrid,
  list: FiList,
  'arrow-left': FiArrowLeft,
  'arrow-right': FiArrowRight,
  check: FiCheck,
  heart: FiHeart,
  menu: FiMenu,
  shield: FiShield,
  award: FiAward,
  users: FiUsers,
  globe: FiGlobe,
  google: FaGoogle,
  inbox: FiInbox,
  plus: FiPlus,
  'check-circle': FiCheckCircle,
  'x-circle': FiXCircle,
  info: FiInfo,
  'layout-dashboard': FiLayout,
  'calendar-days': FiCalendarDays,
  'message-square': FiMessageSquare,
  settings: FiSettings,
  'log-out': FiLogOut,
  'briefcase-medical': FiBriefcase,
  'user-plus': FiUserPlus,
  'trending-up': FiTrendingUp,
  edit: FiEdit,
  'trash-2': FiTrash2,
  send: FiSend,
  'more-vertical': FiMoreVertical,
  phone: FiPhone,
  mail: FiMail,
  'calendar-refresh': FiRefreshCcw,
};

export const NewIcon = React.memo<IconProps>(({ name, className, ...props }) => {
  const IconComponent = ICONS[name];
  if (!IconComponent) {
    return null;
  }
  return <IconComponent className={className} {...props} />;
});
