import React from 'react';

const TimeSlots = ({ selectedTime, onTimeSelect }) => {
  const timeSlots = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', 
    '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', 
    '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', 
    '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', 
    '5:00 PM', '5:30 PM'
  ];

  return (
    <div className="time-slots">
      <h5>Available Times on July 5, 2024</h5>
      <div className="times-grid">
        {timeSlots.map((time, index) => (
          <button
            key={index}
            className={`time-btn ${selectedTime === time ? 'selected' : ''}`}
            onClick={() => onTimeSelect(time)}
          >
            {time}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TimeSlots;