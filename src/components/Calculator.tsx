import { useState, useMemo, useEffect } from 'react'
import DateRangePicker from './DateRangePicker'
import CalendarGrid from './CalendarGrid'
import SprintDatesBreakdown from './SprintDatesBreakdown'
import './Calculator.css'

interface DayData {
  date: Date
  isNonWorking: boolean
  isWeekend: boolean
  standardMeetingHours: number
  otherMeetingHours: number
}

const Calculator = () => {
  const [startDate, setStartDate] = useState<Date | null>(null)
  const [endDate, setEndDate] = useState<Date | null>(null)
  const [allocation, setAllocation] = useState<number>(90)
  const [nonWorkingDays, setNonWorkingDays] = useState<Set<string>>(new Set())
  const [dayDataMap, setDayDataMap] = useState<Map<string, DayData>>(new Map())
  const [isAdvancedExpanded, setIsAdvancedExpanded] = useState<boolean>(false)

  // Generate all days in the sprint range
  const sprintDays = useMemo(() => {
    if (!startDate || !endDate) return []
    
    const days: Date[] = []
    const current = new Date(startDate)
    
    while (current <= endDate) {
      days.push(new Date(current))
      current.setDate(current.getDate() + 1)
    }
    
    return days
  }, [startDate, endDate])

  // Initialize day data when sprint days change
  useEffect(() => {
    if (sprintDays.length === 0) {
      setDayDataMap(new Map())
      return
    }

    setDayDataMap((prevMap) => {
      const newMap = new Map<string, DayData>()
      
      sprintDays.forEach((day) => {
        const dayKey = day.toDateString()
        const dayOfWeek = day.getDay()
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6
        const isNonWorking = isWeekend || nonWorkingDays.has(dayKey)
        
        // Preserve existing meeting hours if day already exists
        const existing = prevMap.get(dayKey)
        
        newMap.set(dayKey, {
          date: new Date(day),
          isNonWorking,
          isWeekend,
          standardMeetingHours: existing?.standardMeetingHours || 0,
          otherMeetingHours: existing?.otherMeetingHours || 0,
        })
      })
      
      return newMap
    })
  }, [sprintDays, nonWorkingDays])

  const toggleDayWorkingStatus = (date: Date) => {
    const dayKey = date.toDateString()
    const dayOfWeek = date.getDay()
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6
    
    // Can't toggle weekends
    if (isWeekend) return
    
    const newNonWorkingDays = new Set(nonWorkingDays)
    
    if (newNonWorkingDays.has(dayKey)) {
      newNonWorkingDays.delete(dayKey)
    } else {
      newNonWorkingDays.add(dayKey)
    }
    
    setNonWorkingDays(newNonWorkingDays)
    
    // Update day data
    const updated = new Map(dayDataMap)
    const dayData = updated.get(dayKey)
    if (dayData) {
      updated.set(dayKey, {
        ...dayData,
        isNonWorking: newNonWorkingDays.has(dayKey),
      })
    }
    setDayDataMap(updated)
  }

  const updateMeetingHours = (date: Date, type: 'standard' | 'other', hours: number) => {
    const dayKey = date.toDateString()
    const updated = new Map(dayDataMap)
    const dayData = updated.get(dayKey)
    
    if (dayData) {
      updated.set(dayKey, {
        ...dayData,
        [type === 'standard' ? 'standardMeetingHours' : 'otherMeetingHours']: hours,
      })
    }
    
    setDayDataMap(updated)
  }

  const calculateWorkHours = () => {
    const workingDays = Array.from(dayDataMap.values()).filter(
      (day) => !day.isNonWorking
    )
    
    const totalDays = workingDays.length
    const totalStandardMeetingHours = workingDays.reduce(
      (sum, day) => sum + day.standardMeetingHours,
      0
    )
    const totalOtherMeetingHours = workingDays.reduce(
      (sum, day) => sum + day.otherMeetingHours,
      0
    )
    
    // Assuming 8 hours per working day
    const totalAvailableHours = totalDays * 8 * (allocation / 100)
    const totalMeetingHours = totalStandardMeetingHours + totalOtherMeetingHours
    const actualWorkHours = totalAvailableHours - totalMeetingHours
    
    return {
      totalDays,
      totalAvailableHours,
      totalMeetingHours,
      actualWorkHours,
    }
  }

  const results = startDate && endDate ? calculateWorkHours() : null

  return (
    <div className="calculator">
      <div className="calculator-card">
        <div className="section">
          <h2>Sprint Details</h2>
          
          <div className="form-group">
            <label htmlFor="allocation">Allocation to this sprint (%)</label>
            <input
              id="allocation"
              type="number"
              min="0"
              max="100"
              value={allocation}
              onChange={(e) => setAllocation(parseInt(e.target.value) || 0)}
              className="allocation-input"
            />
          </div>

          <DateRangePicker
            startDate={startDate}
            endDate={endDate}
            onStartDateChange={setStartDate}
            onEndDateChange={setEndDate}
          />
        </div>

        {startDate && endDate && (
          <>
            <div className="section">
              <h2>Non-working days in sprint</h2>
              <p className="instruction-text">
                Click on any working day to mark it as a holiday. Weekends are automatically marked.
              </p>
              
              <CalendarGrid
                days={sprintDays}
                nonWorkingDays={nonWorkingDays}
                onDayClick={toggleDayWorkingStatus}
              />
              
              {Array.from(nonWorkingDays).filter(
                (key) => {
                  const date = new Date(key)
                  const dayOfWeek = date.getDay()
                  return dayOfWeek !== 0 && dayOfWeek !== 6
                }
              ).length === 0 && (
                <p className="no-holidays-message">
                  No holidays marked. Click on any working day above to mark it as a holiday.
                </p>
              )}
            </div>

            <div className="section advanced-section">
              <button
                type="button"
                className="advanced-header"
                onClick={() => setIsAdvancedExpanded(!isAdvancedExpanded)}
                aria-expanded={isAdvancedExpanded}
              >
                <div className="advanced-header-content">
                  <h2>Sprint dates breakdown</h2>
                  <span className="advanced-badge">Advanced</span>
                </div>
                <svg
                  className={`chevron-icon ${isAdvancedExpanded ? 'expanded' : ''}`}
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 7.5L10 12.5L15 7.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              
              {isAdvancedExpanded && (
                <div className="advanced-content">
                  <SprintDatesBreakdown
                    dayDataMap={dayDataMap}
                    onUpdateMeetingHours={updateMeetingHours}
                  />
                </div>
              )}
            </div>

            {results && (
              <div className="results-section">
                <div className="results-card">
                  <h3>Summary</h3>
                  <div className="results-grid">
                    <div className="result-item">
                      <span className="result-label">Working Days:</span>
                      <span className="result-value">{results.totalDays}</span>
                    </div>
                    <div className="result-item">
                      <span className="result-label">Available Hours:</span>
                      <span className="result-value">{results.totalAvailableHours.toFixed(1)}h</span>
                    </div>
                    <div className="result-item">
                      <span className="result-label">Meeting Hours:</span>
                      <span className="result-value">{results.totalMeetingHours.toFixed(1)}h</span>
                    </div>
                    <div className="result-item highlight">
                      <span className="result-label">Actual Work Hours:</span>
                      <span className="result-value">{results.actualWorkHours.toFixed(1)}h</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default Calculator
