import React, { useEffect, useState } from 'react';
import CollegeService from '../services/collegeService';
import '../css/EventCard.css';

const EventCard = ({ event }) => {
  const [organization, setOrganization] = useState('');

  useEffect(() => {
    const fetchOrgName = async () => {
      const org_Name = await CollegeService.getCollegeById(event.clg_id);
      setOrganization(org_Name);
    };
    fetchOrgName();
  }, []);

  return (
    <div className='ec-event-card'>
      <div className='ec-event-image-wrapper'>
        <img src={event.img_url} alt={event.name} className='ec-event-image' />
      </div>
      <div className='ec-event-details'>
        <p className='ec-event-name'><strong>{event.eventName}</strong></p>
        <p className='ec-event-org'>{organization.name}</p>

        <div className='ec-event-meta'>
          <span className='ec-event-type'>Type: {event.eventType}</span>
          <span className='ec-event-date'>Date: {event.date}</span>
        </div>

        <div className='ec-event-meta'>
          <span className='ec-event-registered'>Registered: {event.registeredCount}</span>
          <span className='ec-event-closes'>Closes On: {event.closesOn}</span>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
