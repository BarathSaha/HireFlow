export function findInterviewConflicts(
  event,
  interviews,
  durationMinutes = 60,
) {
  const start = new Date(event.startsAt).getTime()
  if (Number.isNaN(start)) return []
  const end = start + durationMinutes * 60 * 1000
  return interviews.filter((interview) => {
    if (interview.id === event.id || interview.status === 'Cancelled')
      return false
    if (event.interviewerId && interview.interviewerId !== event.interviewerId)
      return false
    const otherStart = new Date(interview.startsAt).getTime()
    if (Number.isNaN(otherStart)) return false
    const otherEnd = otherStart + durationMinutes * 60 * 1000
    return start < otherEnd && end > otherStart
  })
}
