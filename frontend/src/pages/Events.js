import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Calendar from 'react-calendar';
import { api } from '../utils/api';
import { Calendar as CalendarIcon, MapPin, Clock, Plus, Users, Star, Sparkles, Trophy, Zap } from 'lucide-react';
import { Chip, Fab, Badge } from '@mui/material';
import { Event as EventIcon } from '@mui/icons-material';
import toast from 'react-hot-toast';
import 'react-calendar/dist/Calendar.css';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // Sample events data
  const sampleEvents = [
    {
      _id: '1',
      title: '🎆 Annual Tech Fest 2024',
      description: 'Join us for the biggest technology festival featuring coding competitions, robotics, AI workshops, and tech talks by industry experts.',
      date: new Date('2024-02-15'),
      time: '09:00 AM',
      location: 'Main Auditorium & Tech Labs',
      category: 'cultural',
      organizer: { name: 'Tech Club' },
      attendees: ['user1', 'user2', 'user3'],
      maxAttendees: 500
    },
    {
      _id: '2',
      title: '📚 Machine Learning Workshop',
      description: 'Hands-on workshop covering neural networks, deep learning, and practical ML applications. Bring your laptops!',
      date: new Date('2024-02-10'),
      time: '02:00 PM',
      location: 'Computer Lab 3',
      category: 'workshop',
      organizer: { name: 'Dr. Sarah Chen' },
      attendees: ['user1', 'user4'],
      maxAttendees: 50
    },
    {
      _id: '3',
      title: '⚽ Inter-College Football Championship',
      description: 'Exciting football matches between top colleges. Come cheer for our team and enjoy the thrilling matches!',
      date: new Date('2024-02-20'),
      time: '04:00 PM',
      location: 'Sports Ground',
      category: 'sports',
      organizer: { name: 'Sports Committee' },
      attendees: ['user2', 'user3', 'user5'],
      maxAttendees: 1000
    },
    {
      _id: '4',
      title: '🎭 Cultural Night - Talent Show',
      description: 'Showcase your talents! Dance, music, drama, and more. Prizes for best performances in each category.',
      date: new Date('2024-02-25'),
      time: '07:00 PM',
      location: 'Open Air Theatre',
      category: 'cultural',
      organizer: { name: 'Cultural Committee' },
      attendees: ['user1', 'user3', 'user6'],
      maxAttendees: 300
    },
    {
      _id: '5',
      title: '💼 Career Guidance Seminar',
      description: 'Industry professionals share insights about career opportunities, interview tips, and skill development.',
      date: new Date('2024-02-12'),
      time: '11:00 AM',
      location: 'Seminar Hall A',
      category: 'seminar',
      organizer: { name: 'Placement Cell' },
      attendees: ['user4', 'user5'],
      maxAttendees: 200
    }
  ];

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await api.getEvents();
      const combinedEvents = [...sampleEvents, ...response.data];
      setEvents(combinedEvents);
    } catch (error) {
      setEvents(sampleEvents);
      toast.success('Loaded sample events for demonstration');
    }
    setLoading(false);
  };

  const getEventsForDate = (date) => {
    return events.filter(event => 
      new Date(event.date).toDateString() === date.toDateString()
    );
  };

  const handleJoinEvent = async (eventId) => {
    try {
      await api.joinEvent(eventId);
      toast.success('Joined event successfully!');
      fetchEvents();
    } catch (error) {
      toast.error('Failed to join event');
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full"
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 bg-white rounded-2xl p-6 shadow-lg"
        >
          <div>
            <h1 className="text-4xl font-poppins font-bold gradient-text mb-2">
              📅 Events Calendar
            </h1>
            <p className="text-gray-600 font-inter">
              Discover and join <span className="font-semibold text-primary">{events.length}</span> exciting events
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="mt-4 md:mt-0 bg-gradient-to-r from-primary to-secondary text-white px-6 py-3 rounded-full flex items-center space-x-2 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <EventIcon className="h-5 w-5" />
            <span className="font-semibold">Create Event</span>
          </motion.button>
        </motion.div>

        {/* Create Event Form */}
        {showCreateForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-8"
          >
            <CreateEventForm 
              onSuccess={() => { setShowCreateForm(false); fetchEvents(); }} 
            />
          </motion.div>
        )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">Calendar</h2>
          <Calendar
            onChange={setSelectedDate}
            value={selectedDate}
            className="w-full"
            tileContent={({ date }) => {
              const dayEvents = getEventsForDate(date);
              return dayEvents.length > 0 ? (
                <div className="bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mt-1">
                  {dayEvents.length}
                </div>
              ) : null;
            }}
          />
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">
            Events for {selectedDate.toDateString()}
          </h2>
          <div className="space-y-4">
            {getEventsForDate(selectedDate).map(event => (
              <div key={event._id} className="border-l-4 border-primary pl-4">
                <h3 className="font-semibold">{event.title}</h3>
                <p className="text-gray-600 text-sm mb-2">{event.description}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span>{event.location}</span>
                  </div>
                </div>
                <button
                  onClick={() => handleJoinEvent(event._id)}
                  className="mt-2 bg-primary text-white px-3 py-1 rounded text-sm"
                >
                  Join Event
                </button>
              </div>
            ))}
            {getEventsForDate(selectedDate).length === 0 && (
              <p className="text-gray-500">No events scheduled for this date.</p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">Upcoming Events</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {events
            .filter(event => new Date(event.date) >= new Date())
            .slice(0, 6)
            .map(event => (
              <div key={event._id} className="border rounded-lg p-4">
                <h3 className="font-semibold mb-2">{event.title}</h3>
                <p className="text-gray-600 text-sm mb-2">{event.description}</p>
                <div className="text-sm text-gray-500 space-y-1">
                  <div className="flex items-center space-x-1">
                    <CalendarIcon className="h-4 w-4" />
                    <span>{new Date(event.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span>{event.location}</span>
                  </div>
                </div>
                <button
                  onClick={() => handleJoinEvent(event._id)}
                  className="mt-3 w-full bg-primary text-white py-1 rounded text-sm"
                >
                  Join Event
                </button>
              </div>
            ))}
        </div>
      </div>
      </div>
    </div>
  );
};

const CreateEventForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '', description: '', date: '', time: '', location: '', category: 'academic'
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.createEvent(formData);
      toast.success('Event created successfully!');
      onSuccess();
    } catch (error) {
      toast.error('Failed to create event');
    }
    setLoading(false);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow mb-6">
      <h2 className="text-xl font-bold mb-4">Create New Event</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Event Title"
            required
            className="px-4 py-2 border rounded-lg"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />
          <select
            className="px-4 py-2 border rounded-lg"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          >
            <option value="academic">Academic</option>
            <option value="cultural">Cultural</option>
            <option value="sports">Sports</option>
            <option value="workshop">Workshop</option>
            <option value="seminar">Seminar</option>
          </select>
        </div>
        
        <textarea
          placeholder="Event Description"
          className="w-full px-4 py-2 border rounded-lg"
          rows="3"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="date"
            required
            className="px-4 py-2 border rounded-lg"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          />
          <input
            type="time"
            className="px-4 py-2 border rounded-lg"
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
          />
          <input
            type="text"
            placeholder="Location"
            className="px-4 py-2 border rounded-lg"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary text-white py-2 rounded-lg disabled:opacity-50"
        >
          {loading ? 'Creating...' : 'Create Event'}
        </button>
      </form>
    </div>
  );
};

export default Events;