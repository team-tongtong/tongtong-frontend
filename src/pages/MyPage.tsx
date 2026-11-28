import { useQuery } from '@tanstack/react-query'
import catFace from '@/assets/character-cat-face.png'
import chevron from '@/assets/profile-chevron.svg'
import { AppHeader } from '@/components/layout/AppHeader'
import { currentUserQuery } from '@/features/users/api'
import styles from './MyPage.module.css'

function AccountRow({ label, value }: { label: string; value?: string }) {
  return (
    <button type="button" className={styles.row} disabled>
      <strong>{label}</strong>
      <span>{value}</span>
      <img src={chevron} alt="" width="17" height="17" />
    </button>
  )
}

export function MyPage() {
  const profile = useQuery(currentUserQuery)

  return (
    <main className={styles.page}>
      <AppHeader title="My Page" />
      <div className={styles.body}>
        <div className={styles.avatar}>
          <img src={catFace} alt="프로필 캐릭터" width="57" height="57" />
        </div>
        <section aria-label="계정 정보" className={styles.card}>
          {profile.data ? (
            <>
              <AccountRow
                label="닉네임"
                value={profile.data.nickname || '미등록'}
              />
              <AccountRow label="이름" value={profile.data.name || '미등록'} />
              <AccountRow
                label="이메일"
                value={profile.data.email || '미등록'}
              />
            </>
          ) : profile.isError ? (
            <div className={styles.feedback}>
              <p role="alert">계정 정보를 불러오지 못했어요.</p>
              <button type="button" onClick={() => void profile.refetch()}>
                다시 시도
              </button>
            </div>
          ) : (
            <p className={styles.feedback} role="status">
              계정 정보를 불러오는 중이에요.
            </p>
          )}
          <AccountRow label="비밀번호 변경" />
          <AccountRow label="휴대폰 번호 변경" />
        </section>
        <div className={styles.card}>
          <AccountRow label="환불 관리" />
        </div>
      </div>
    </main>
  )
}
