import React, { useEffect, useState } from 'react';
import EventService from '../services/eventService';
import CollegeService from '../services/collegeService';
import { Link, useParams } from 'react-router-dom';
import '../css/EventPage.css';

const EventPage = () => {
  const { eventId } = useParams();
  const [event, setEvent] = useState('');
  const [organization, setOrganization] = useState('');

  useEffect(() => {
    const fetchEvent = async () => {
      const eventData = await EventService.getEventById(eventId);
      setEvent(eventData);
      const orgData = await CollegeService.getCollegeById(eventData.clg_id);
      setOrganization(orgData);
    };
    fetchEvent();
  }, []);

  return (
    <main className="ep-container">
      <h1 className="ep-title">{event.eventName}</h1>
      <img src={event.img_url} alt="event" className="ep-image" />

      <div className="ep-section">
        <h2 className="ep-section-title">Event Details</h2>
        <p><strong>Date:</strong> {event.date}</p>
        <p><strong>Time:</strong> {event.time}</p>
        <p><strong>Venue:</strong> {event.venue}</p>
      </div>

      <div className="ep-section">
        <h2 className="ep-section-title">Contact Details</h2>
        <p><strong>Registration Link:</strong> <a href={event.registrationLink} target="_blank" rel="noopener noreferrer">{event.registrationLink}</a></p>
        <p><strong>Coordinators:</strong> {event.coordinators}</p>
        <p><strong>Contact Number:</strong> {event.contactNumber}</p>
      </div>

      <div className="ep-section">
        <h2 className="ep-section-title">Institution Details</h2>
        <p><strong>{organization.name}</strong></p>
        <p>Visit the institution page: </p>
        <Link to={`/student/college/${organization.id}`} className="ep-link">Click here</Link>
      </div>
    </main>
  );
};

export default EventPage;
