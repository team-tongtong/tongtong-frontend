import { Link, NavLink } from 'react-router'
import catFace from '@/assets/character-cat-face.png'
import addIcon from '@/assets/search/add.svg'
import searchIcon from '@/assets/search/nav-search.svg'
import activeSearchIcon from '@/assets/search/nav-search-active.svg'
import styles from './BottomNavigation.module.css'

const tabs = [
  {
    path: '/',
    label: '홈',
    icon: 'M2 10 12 2l10 8v11a1 1 0 0 1-1 1h-6v-7H9v7H3a1 1 0 0 1-1-1Z',
  },
  {
    path: '/search',
    label: '검색',
    image: searchIcon,
    activeImage: activeSearchIcon,
  },
  {
    path: '/orders',
    label: '주문 내역',
    iconSize: 36,
    icon: 'M19 3H5C3.9 3 3 3.9 3 5v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2ZM9 17H7v-2h2v2Zm0-4H7v-2h2v2Zm0-4H7V7h2v2Zm8 8h-6v-2h6v2Zm0-4h-6v-2h6v2Zm0-4h-6V7h6v2Z',
  },
  {
    path: '/mypage',
    label: '마이페이지',
    icon: 'M12 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 12c-5 0-10 2.4-10 6v1a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-1c0-3.6-5-6-10-6Z',
  },
]

function TabLink({
  path,
  label,
  icon,
  iconSize = 32,
  image,
  activeImage,
}: (typeof tabs)[number]) {
  return (
    <NavLink to={path} end aria-label={label} className={styles.item}>
      {({ isActive }) =>
        image ? (
          <img
            src={isActive ? activeImage : image}
            width="30"
            height="30"
            alt=""
          />
        ) : (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            width={iconSize}
            height={iconSize}
          >
            <path fill="currentColor" fillRule="evenodd" d={icon} />
          </svg>
        )
      }
    </NavLink>
  )
}

export function BottomNavigation() {
  return (
    <nav className={styles.bar} aria-label="주요 메뉴">
      {tabs.slice(0, 2).map((tab) => (
        <TabLink key={tab.path} {...tab} />
      ))}
      <Link to="/rooms/new" aria-label="모집방 만들기" className={styles.item}>
        <span className={styles.create}>
          <img src={catFace} alt="" />
          <span aria-hidden="true" className={styles.badge}>
            <img src={addIcon} width="14" height="14" alt="" />
          </span>
        </span>
      </Link>
      {tabs.slice(2).map((tab) => (
        <TabLink key={tab.path} {...tab} />
      ))}
    </nav>
  )
}
