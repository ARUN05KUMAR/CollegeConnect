import React, { useEffect, useState } from 'react';
import EventService from '../services/eventService';
import EventCard from '../components/EventCard';
import { Link } from 'react-router-dom';
import '../css/StudentHome.css';

const StudentHome = () => {
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUpcomingEvents = async () => {
      try {
        const events = await EventService.getAllUpcomingEvents();
        setUpcomingEvents(events);
        console.log(events,'empty');
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUpcomingEvents();
  }, []);

  const eventCategories = [
    { title: 'Cultural Events', type: 'culturalEvent' },
    { title: 'Academic Events', type: 'academicEvent' },
    { title: 'Technical Events', type: 'technicalEvent' },
    { title: 'Entrepreneurship Events', type: 'entrepreneurship&BusinessEvent' },
    { title: 'Literary Events', type: 'literaryEvent' },
    { title: 'Sports Events', type: 'sportsEvent' },
    { title: 'Social Events', type: 'socialEvent' },
    { title: 'Professional & Career Events', type: 'professional&CareerOrientedEvent' }
  ];

  return (
    <div>
      <main>
        <div className='event-flash'>
        </div>
        
        <div className='upcoming-events'>
          {loading ? ( <p>Loading events...</p>) : upcomingEvents.length === 0 ? 
          (
            <p>
              No upcoming events found.
            </p>
          ) : 
          (  eventCategories.map((category) => {
              const filteredEvents = upcomingEvents.filter(event => event.eventType === category.type);
              return (
                <div key={category.type} className={`${category.type}-section`}>
                  <h3>{category.title}</h3>
                  {filteredEvents.length === 0 ? (
                    <p>No {category.title.toLowerCase()} yet.</p>
                  ) : (
                    <ul>
                      {filteredEvents.map((event) => (
                        <Link to={`/student/event/${event.eventId}`}>
                        <li key={event.eventId}>
                          <EventCard event={event} />
                        </li>
                        </Link>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })
          )}
        </div>
      </main>
    </div>
  );
};

export default StudentHome;
