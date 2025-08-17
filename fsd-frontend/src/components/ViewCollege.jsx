import React, { useEffect, useState } from 'react';
import EventService from '../services/eventService';
import { Link } from 'react-router-dom';
import EventCard from './EventCard';
import '../css/ViewCollege.css';

const ViewCollege = ({ college }) => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      setEvents(await EventService.getAllEventsByCollege(college.id));
    };
    fetchEvents();
  }, []);

  return (
    <div className="vc-container">
      <div className="vc-header">
        <img src={college.collegeLogo} alt="logo" className="vc-logo" />
        <h1 className="vc-title">{college.collegeName}</h1>
      </div>

      <div className="vc-info-section">
        <label>About College</label>
        <p>{college.collegeDescription}</p>

        <label>College Address</label>
        <p>{college.address}</p>

        <label>College Email</label>
        <p>{college.email}</p>

        <label>College Contact Number</label>
        <p>{college.phoneNumber}</p>

        <label>College Website URL</label>
        <a href={college.websiteUrl} target="_blank" rel="noopener noreferrer">
          {college.websiteUrl}
        </a>
      </div>

      <div className="vc-events-section">
        <h2>Upcoming Events</h2>
        {events.length === 0 ? (
          <p className="vc-no-events">No Upcoming Events...</p>
        ) : (
          <ul className="vc-event-list">
            {events.map((event) => (
              <li key={event.eventId} className="vc-event-item">
                <Link to={`/student/event/${event.eventId}`} className="vc-event-link">
                  <EventCard event={event} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ViewCollege;
