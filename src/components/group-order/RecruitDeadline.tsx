export function RecruitDeadline({
  value,
  timeOnly = false,
}: {
  value: string
  timeOnly?: boolean
}) {
  const time = value.slice(11, 16)
  return (
    <time
      dateTime={value}
      aria-label={timeOnly ? `모집 마감 ${time}` : undefined}
    >
      {timeOnly ? time : `모집 마감 ${time}`}
    </time>
  )
}
