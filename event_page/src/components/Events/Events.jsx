import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Events.css";

const Events = () => {

  const [events, setEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  

  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  // Dummy Events
  useEffect(() => {
    setEvents([
      

        {
          _id: "660c07e812d34e9ba0cd99ef",
          name: "Tech Summit 2026",
          date: "2026-10-10",
          location: "Hyderabad",
          category: "IT",
          image:
            "https://images.unsplash.com/photo-1511578314322-379afb476865",
        },
      
        {
          _id: "660c07e812d34e9ba0cd99ef",
          name: "AI Workshop",
          date: "2026-08-20",
          location: "Bangalore",
          category: "IT",
          image:
            "https://images.unsplash.com/photo-1677442136019-21780ecad995",
        },
      
        {
          _id: "660c07e812d34e9ba0cd99ef",
          name: "Cyber Security Bootcamp",
          date: "2026-11-05",
          location: "Pune",
          category: "IT",
          image:
            "https://images.unsplash.com/photo-1510511459019-5dda7724fd87",
        },
      
        {
          _id: "660c07e812d34e9ba0cd99ef",
          name: "Data Science Masterclass",
          date: "2026-09-15",
          location: "Chennai",
          category: "IT",
          image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
        },
      
        {
          _id: "660c07e812d34e9ba0cd99ef",
          name: "Web Development Hackathon",
          date: "2026-12-01",
          location: "Mumbai",
          category: "IT",
          image:
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
        },
      
        {
          _id: "660c07e812d34e9ba0cd99ef",
          name: "Cloud Computing Seminar",
          date: "2026-07-28",
          location: "Delhi",
          category: "IT",
          image:
            "https://images.unsplash.com/photo-1451187580459-43490279c0fa",
        },
      
        // NON-IT EVENTS
      
        {
          _id: "660c07e812d34e9ba0cd99ef",
          name: "Business Leadership Summit",
          date: "2026-09-08",
          location: "Hyderabad",
          category: "NON-IT",
          image:
            "https://images.unsplash.com/photo-1552664730-d307ca884978",
        },
      
        {
          _id: "660c07e812d34e9ba0cd99ef",
          name: "Digital Marketing Workshop",
          date: "2026-08-12",
          location: "Mumbai",
          category: "NON-IT",
          image:
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
        },
      
        {
          _id: "660c07e812d34e9ba0cd99ef",
          name: "Finance & Investment Expo",
          date: "2026-10-18",
          location: "Delhi",
          category: "NON-IT",
          image:
            "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a",
        },
      
        {
          _id: "660c07e812d34e9ba0cd99ef",
          name: "Human Resource Conference",
          date: "2026-11-22",
          location: "Chennai",
          category: "NON-IT",
          image:
            "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
        },
      
        {
          _id: "660c07e812d34e9ba0cd99ef",
          name: "Startup Networking Meet",
          date: "2026-12-10",
          location: "Bangalore",
          category: "NON-IT",
          image:
            "https://images.unsplash.com/photo-1515169067868-5387ec356754",
        },
      
        {
          _id: "660c07e812d34e9ba0cd99ef",
          name: "Entrepreneurship Bootcamp",
          date: "2026-07-14",
          location: "Pune",
          category: "NON-IT",
          image:
            "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
        },
      
      ]);
    
    
  }, []);

  const openForm = (event) => {
    
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {

    e.preventDefault();
  
    try {
  
      const newRegistration = {
        _id: Date.now(),
  
        studentName: formData.name,
  
        email: formData.email,
  
        eventId: {
          name: "Tech Summit 2026",
          category: "IT",
          date: "2026-10-10",
        },
      };
  
      // OLD DATA
  
      const oldData =
        JSON.parse(localStorage.getItem("registrations")) || [];
  
      // ADD NEW DATA
  
      oldData.push(newRegistration);
  
      // SAVE
  
      localStorage.setItem(
        "registrations",
        JSON.stringify(oldData)
      );
  
      alert("Successfully Registered");
  
      setShowForm(false);
  
    } catch (error) {
  
      console.log(error);
  
      alert("Registration Failed");
    }
  };

  return (
    <div className="events-container" id="events">

      <h1 className="title">Upcoming Events</h1>

      <div className="events-grid">

        {events.map((event) => (
          <div className="event-card" key={event._id}>

            <img src={event.image} alt={event.name} />

            <div className="event-content">

  <span className="category">
    {event.category}
  </span>

  <h2>{event.name}</h2>

  <p>
    📅 {event.date}
  </p>

  <p>
    📍 {event.location}
  </p>

  <button onClick={openForm}>
    Register Now
  </button>

</div>
          </div>
        ))}

      </div>

      {showForm && (
        <div className="popup-overlay">

          <div className="popup-form">

            <h2>Register Event</h2>

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                placeholder="Enter Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                placeholder="Enter Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <button type="submit">
                Submit
              </button>

              <button
                type="button"
                className="close-btn"
                onClick={closeForm}
              >
                Close
              </button>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Events;