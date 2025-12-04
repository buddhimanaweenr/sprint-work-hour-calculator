import './CalendarGrid.css'

interface CalendarGridProps {
  days: Date[]
  nonWorkingDays: Set<string>
  onDayClick: (date: Date) => void
}

const CalendarGrid = ({ days, nonWorkingDays, onDayClick }: CalendarGridProps) => {
  const formatDayLabel = (date: Date): string => {
    const dayOfWeek = date.toLocaleDateString('en-US', { weekday: 'short' })
    const day = date.getDate()
    return `${dayOfWeek} ${day}`
  }

  const isWeekend = (date: Date): boolean => {
    const dayOfWeek = date.getDay()
    return dayOfWeek === 0 || dayOfWeek === 6
  }

  const isNonWorking = (date: Date): boolean => {
    return isWeekend(date) || nonWorkingDays.has(date.toDateString())
  }

  return (
    <div className="calendar-grid">
      {days.map((day, index) => {
        const isWeekendDay = isWeekend(day)
        const isNonWorkingDay = isNonWorking(day)
        
        return (
          <div
            key={index}
            className={`calendar-day ${isNonWorkingDay ? 'non-working' : 'working'}`}
            onClick={() => !isWeekendDay && onDayClick(day)}
            title={isNonWorkingDay ? 'Non-working day' : 'Working day - Click to mark as holiday'}
          >
            <span className="day-label">{formatDayLabel(day)}</span>
            {isNonWorkingDay && (
              <span className="x-mark" onClick={(e) => {
                e.stopPropagation()
                if (!isWeekendDay) {
                  onDayClick(day)
                }
              }}>
                ✕
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default CalendarGrid

