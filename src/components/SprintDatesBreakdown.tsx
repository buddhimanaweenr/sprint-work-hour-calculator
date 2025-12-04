import { useState } from 'react'
import './SprintDatesBreakdown.css'

interface DayData {
  date: Date
  isNonWorking: boolean
  isWeekend: boolean
  standardMeetingHours: number
  otherMeetingHours: number
}

interface SprintDatesBreakdownProps {
  dayDataMap: Map<string, DayData>
  onUpdateMeetingHours: (date: Date, type: 'standard' | 'other', hours: number) => void
}

const SprintDatesBreakdown = ({
  dayDataMap,
  onUpdateMeetingHours,
}: SprintDatesBreakdownProps) => {
  const [expandedDays, setExpandedDays] = useState<Set<string>>(new Set())

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const formatDayOfWeek = (date: Date): string => {
    return date.toLocaleDateString('en-US', { weekday: 'short' })
  }

  const toggleDayExpanded = (dayKey: string) => {
    const newExpanded = new Set(expandedDays)
    if (newExpanded.has(dayKey)) {
      newExpanded.delete(dayKey)
    } else {
      newExpanded.add(dayKey)
    }
    setExpandedDays(newExpanded)
  }

  const addMeetingHours = (date: Date, type: 'standard' | 'other', hours: number) => {
    const dayKey = date.toDateString()
    const dayData = dayDataMap.get(dayKey)
    if (dayData) {
      const currentHours = type === 'standard' 
        ? dayData.standardMeetingHours 
        : dayData.otherMeetingHours
      onUpdateMeetingHours(date, type, currentHours + hours)
    }
  }

  const days = Array.from(dayDataMap.values()).sort(
    (a, b) => a.date.getTime() - b.date.getTime()
  )

  return (
    <div className="sprint-dates-breakdown">
      {days.map((dayData) => {
        const dayKey = dayData.date.toDateString()
        const isExpanded = expandedDays.has(dayKey)

        return (
          <div key={dayKey} className="day-breakdown-item">
            <div className="day-header">
              <div className="day-info">
                <span className="day-date">
                  {formatDate(dayData.date)} ({formatDayOfWeek(dayData.date)})
                </span>
                {dayData.isNonWorking && (
                  <span className="non-working-badge">Non-working day</span>
                )}
              </div>
            </div>

            {dayData.isNonWorking ? (
              <div className="non-working-message">
                <div className="meeting-section">
                  <div className="meeting-label">Standard Meeting Hours</div>
                  <div className="meeting-value">Not a working day</div>
                </div>
                <div className="meeting-section">
                  <div className="meeting-label">Other Meeting Hours</div>
                  <div className="meeting-value">Not a working day</div>
                </div>
              </div>
            ) : (
              <div className="meeting-hours-section">
                <div className="meeting-section">
                  <div className="meeting-label">Standard Meeting Hours</div>
                  {isExpanded ? (
                    <div className="meeting-input-group">
                      <input
                        type="number"
                        min="0"
                        step="0.5"
                        value={dayData.standardMeetingHours || ''}
                        onChange={(e) =>
                          onUpdateMeetingHours(
                            dayData.date,
                            'standard',
                            parseFloat(e.target.value) || 0
                          )
                        }
                        className="meeting-hours-input"
                        placeholder="0"
                      />
                      <span className="hours-label">hours</span>
                      <button
                        type="button"
                        onClick={() => addMeetingHours(dayData.date, 'standard', 0.5)}
                        className="add-meeting-button"
                      >
                        +0.5h
                      </button>
                      <button
                        type="button"
                        onClick={() => addMeetingHours(dayData.date, 'standard', 1)}
                        className="add-meeting-button"
                      >
                        +1h
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => toggleDayExpanded(dayKey)}
                      className="add-meeting-button primary"
                    >
                      + Add Standard Meeting
                    </button>
                  )}
                </div>

                <div className="meeting-section">
                  <div className="meeting-label">Other Meeting Hours</div>
                  {isExpanded ? (
                    <div className="meeting-input-group">
                      <input
                        type="number"
                        min="0"
                        step="0.5"
                        value={dayData.otherMeetingHours || ''}
                        onChange={(e) =>
                          onUpdateMeetingHours(
                            dayData.date,
                            'other',
                            parseFloat(e.target.value) || 0
                          )
                        }
                        className="meeting-hours-input"
                        placeholder="0"
                      />
                      <span className="hours-label">hours</span>
                      <button
                        type="button"
                        onClick={() => addMeetingHours(dayData.date, 'other', 0.5)}
                        className="add-meeting-button"
                      >
                        +0.5h
                      </button>
                      <button
                        type="button"
                        onClick={() => addMeetingHours(dayData.date, 'other', 1)}
                        className="add-meeting-button"
                      >
                        +1h
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => toggleDayExpanded(dayKey)}
                      className="add-meeting-button primary"
                    >
                      + Add Other Meeting
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default SprintDatesBreakdown

