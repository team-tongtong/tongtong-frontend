import add from '@/assets/search/add.svg'
import styles from './SearchList.module.css'

type MenuListItemProps = {
  image: string
  name: string
  description: string
  price: number
  disabled?: boolean
  onAdd: () => void
}

export function MenuListItem({
  image,
  name,
  description,
  price,
  disabled,
  onAdd,
}: MenuListItemProps) {
  return (
    <button
      type="button"
      className={styles.menu}
      aria-label={`${name} 추가`}
      disabled={disabled}
      onClick={onAdd}
    >
      <span className={styles.copy}>
        <strong className={styles.menuName}>{name}</strong>
        <span className={styles.description}>{description}</span>
        <span className={styles.price}>{price.toLocaleString('ko-KR')}원</span>
      </span>
      <span className={styles.photo}>
        <img className={styles.food} src={image} alt="" />
        <span className={styles.addBadge} aria-hidden="true">
          <img src={add} alt="" />
        </span>
      </span>
    </button>
  )
}
