export function calculateStreak (dates) {
  if(dates.length === 0) return 0

  let streak = 0
  let current = new Date()

  for(let d of dates){
    const logDate = new Date(d.date)

    const diff = Math.floor(
      (current - logDate) / (1000 * 60 * 60 * 24)
    )

    if(diff === 0 || diff === 1){
      streak ++
      current = logDate
    } else {
      break
    }
  }

  return streak
}