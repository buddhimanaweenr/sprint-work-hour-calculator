import { useRef } from 'react'
import './DateRangePicker.css'

interface DateRangePickerProps {
  startDate: Date | null
  endDate: Date | null
  onStartDateChange: (date: Date | null) => void
  onEndDateChange: (date: Date | null) => void
}

const DateRangePicker = ({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
}: DateRangePickerProps) => {
  const startDateInputRef = useRef<HTMLInputElement>(null)
  const endDateInputRef = useRef<HTMLInputElement>(null)

  const formatDateForInput = (date: Date | null): string => {
    if (!date) return ''
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  const formatDateForDisplay = (date: Date | null): string => {
    if (!date) return ''
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const handleStartDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value) {
      onStartDateChange(new Date(value))
    } else {
      onStartDateChange(null)
    }
  }

  const handleEndDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value) {
      onEndDateChange(new Date(value))
    } else {
      onEndDateChange(null)
    }
  }

  const handleCalendarClick = () => {
    if (!startDate && startDateInputRef.current) {
      startDateInputRef.current.showPicker?.()
    } else if (startDate && !endDate && endDateInputRef.current) {
      endDateInputRef.current.showPicker?.()
    } else if (startDateInputRef.current) {
      startDateInputRef.current.showPicker?.()
    }
  }

  return (
    <div className="date-range-picker">
      <label>Sprint date range</label>
      <div className="date-range-display">
        {startDate && endDate ? (
          <div 
            className="date-range-text"
            onClick={handleCalendarClick}
            style={{ cursor: 'pointer' }}
          >
            <span>{formatDateForDisplay(startDate)}</span>
            <span className="arrow">→</span>
            <span>{formatDateForDisplay(endDate)}</span>
          </div>
        ) : (
          <div 
            className="date-range-placeholder"
            onClick={handleCalendarClick}
            style={{ cursor: 'pointer' }}
          >
            Select date range
          </div>
        )}
        <div className="date-inputs">
          <input
            ref={startDateInputRef}
            type="date"
            value={formatDateForInput(startDate)}
            onChange={handleStartDateChange}
            className="date-input-hidden"
            aria-label="Start date"
          />
          <input
            ref={endDateInputRef}
            type="date"
            value={formatDateForInput(endDate)}
            onChange={handleEndDateChange}
            min={startDate ? formatDateForInput(startDate) : undefined}
            className="date-input-hidden"
            aria-label="End date"
          />
          <button 
            type="button" 
            className="calendar-icon-button" 
            aria-label="Select dates"
            onClick={handleCalendarClick}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 2V4M14 2V4M3 8H17M4 4H16C16.5523 4 17 4.44772 17 5V16C17 16.5523 16.5523 17 16 17H4C3.44772 17 3 16.5523 3 16V5C3 4.44772 3.44772 4 4 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

export default DateRangePicker
