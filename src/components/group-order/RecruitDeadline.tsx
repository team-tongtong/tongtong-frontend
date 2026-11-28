export function RecruitDeadline({
  value,
  className,
}: {
  value: string
  className?: string
}) {
  const time = value.slice(11, 16)
  return (
    <time
      className={className}
      dateTime={value}
      aria-label={`모집 마감 ${time} 예정`}
    >
      {time} 예정
    </time>
  )
}
