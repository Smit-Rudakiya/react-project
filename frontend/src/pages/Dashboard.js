import React, { useEffect, useState } from 'react';
import { getDashboardData, deleteEvent, updateEvent, sendConfirmationSMS } from '../api';
import "./dashboard.css";


function Dashboard() {
  const [data, setData] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  const [editMode, setEditMode] = useState(null);
  const username = localStorage.getItem('user');

  useEffect(() => {
    fetchDashboard();
  }, [username]);

  const fetchDashboard = async () => {
    try {
      const dashboardData = await getDashboardData(username);
      setData(dashboardData);
    } catch (err) {
      console.error('Failed to load dashboard');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event?')) return;
    await deleteEvent(id);
    fetchDashboard();
  };

  const handleEdit = async (id, updatedFields) => {
    await updateEvent(id, updatedFields);
    setEditMode(null);
    fetchDashboard();
  };

  const handleSendSMS = async (phone, title, date) => {
    await sendConfirmationSMS(phone, title, date);
    alert('SMS sent');
  };

  if (!data) return <p>Loading...</p>;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>{username}'s Dashboard</h2>
      </div>

      <div className="event-section">
        <h3>Hosted Events ({data.hostedCount})</h3>
        <ul className="event-list">
          {data.hostedEvents.map(event => (
            <li key={event._id} className="event-list-item">
              <strong>{event.title}</strong>
              <button onClick={() => setExpandedId(expandedId === event._id ? null : event._id)}>
                {expandedId === event._id ? 'Hide' : 'See More'}
              </button>

              {expandedId === event._id && (
                <div className="event-details">
                  {editMode === event._id ? (
                    <EditForm event={event} onSave={handleEdit} onCancel={() => setEditMode(null)} />
                  ) : (
                    <>
                      <p><strong>Date:</strong> {new Date(event.date).toLocaleString()}</p>
                      <p><strong>Description:</strong> {event.description}</p>
                      <p><strong>Location:</strong> {event.location}</p>

                      <div className="event-actions">
                        <button onClick={() => setEditMode(event._id)} className="edit-btn">Edit</button>
                        <button onClick={() => handleDelete(event._id)} className="delete-btn">Delete</button>
                      </div>

                      <h4>Participants ({event.participants?.length || 0})</h4>
                      <ul>
                        {event.participants?.map((p, index) => (
                          <li key={index} className="participant-item">
                            {p.username} ({p.email}) - {p.phone}
                            <button onClick={() => handleSendSMS(p.phone, event.title, event.date)} className="sms-btn">Send SMS</button>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="event-section">
        <h3>Joined Events ({data.joinedCount})</h3>
        <ul className="event-list">
          {data.joinedEvents.map(event => (
            <li key={event._id} className="event-list-item">{event.title}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function EditForm({ event, onSave, onCancel }) {
  const [title, setTitle] = useState(event.title);
  const [description, setDescription] = useState(event.description);
  const [date, setDate] = useState(event.date);
  const [location, setLocation] = useState(event.location);

  const handleSubmit = () => {
    onSave(event._id, { title, description, date, location });
  };

  return (
    <div className="edit-form">
      <p><input value={title} onChange={e => setTitle(e.target.value)} /></p>
      <p><input value={description} onChange={e => setDescription(e.target.value)} /></p>
      <p><input type="datetime-local" value={date} onChange={e => setDate(e.target.value)} /></p>
      <p><input value={location} onChange={e => setLocation(e.target.value)} /></p>
      <button onClick={handleSubmit} className="save-btn">Save</button>
      <button onClick={onCancel} className="cancel-btn">Cancel</button>
    </div>
  );
}

export default Dashboard;
