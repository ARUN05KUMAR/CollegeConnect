import React, { useState } from 'react';
import axios from 'axios';
import eventService from '../services/eventService';
import '../css/CollegeHome.css';

const CollegeHome = () => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    eventName: '',
    eventType: '',
    registeredCount: '',
    img_url: '',
    date: '',
    time: '',
    venue: '',
    registrationLink: '',
    coordinators: '',
    contactNumber: '',
    closesOn: '',
  });

  const [uploading, setUploading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const logoData = new FormData();
    logoData.append('file', file);
    logoData.append('upload_preset', 'unsigned_preset'); // Replace with your preset

    try {
      setUploading(true);
      const res = await axios.post(
        'https://api.cloudinary.com/v1_1/di82wnwxf/upload',
        logoData
      );
      const uploadedLogoUrl = res.data.secure_url;
      setFormData((prev) => ({ ...prev, img_url: uploadedLogoUrl }));
      setUploading(false);
    } catch (err) {
      console.error('Upload failed:', err);
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const id=sessionStorage.getItem('loggedInUserId');
      await eventService.addEvent(formData,id);
      alert('Event added successfully!');
      setShowForm(false);
      setFormData({
        eventName: '',
        eventType: '',
        registeredCount: '',
        img_url: '',
        date: '',
        time: '',
        venue: '',
        registrationLink: '',
        coordinators: '',
        contactNumber: '',
        closesOn: '',
      });
    } catch (err) {
      console.error('Failed to add event:', err);
      alert('Failed to add event.');
    }
  };

  return (
    <div className="event-page-container">
      <button className="add-event-button" onClick={() => setShowForm(true)}>
        Add Event
      </button>

      {showForm && (
        <div className="event-form-container">
          <form className="event-form" onSubmit={handleSubmit}>
            <h2>Add New Event</h2>

            {[
              { name: 'eventName', type: 'text' },
              { name: 'eventType', type: 'text' },
              { name: 'registeredCount', type: 'number' },
              { name: 'date', type: 'date' },
              { name: 'time', type: 'time' },
              { name: 'venue', type: 'text' },
              { name: 'registrationLink', type: 'url' },
              { name: 'coordinators', type: 'text' },
              { name: 'contactNumber', type: 'text' },
              { name: 'closesOn', type: 'date' },
            ].map(({ name, type }) => (
              <div key={name}>
                <label>{name}</label>
                <input
                  type={type}
                  name={name}
                  value={formData[name]}
                  onChange={handleInputChange}
                  required
                />
              </div>
            ))}

            <div>
              <label>Event Image</label>
              <input type="file" accept="image/*" onChange={handleImageUpload} />
              {uploading && <p>Uploading...</p>}
              {formData.img_url && (
                <img src={formData.img_url} alt="Uploaded" width="150" />
              )}
            </div>

            <div className="form-buttons">
              <button type="submit">Submit</button>
              <button type="button" onClick={() => setShowForm(false)}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default CollegeHome;
