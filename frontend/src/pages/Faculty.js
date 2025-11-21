import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Mail, Phone, MapPin, ExternalLink, Users, Award, BookOpen } from 'lucide-react';
import { Chip, Avatar } from '@mui/material';

const Faculty = () => {
  const [faculty, setFaculty] = useState([]);
  const [filteredFaculty, setFilteredFaculty] = useState([]);
  const [filters, setFilters] = useState({ department: '', search: '' });

  const sampleFaculty = [
       {
      id: '5',
      name: 'DR. Sonika Jindal',
      designation: 'Head Professor',
      department: 'Computer Science',
      subjects: ['Web Development', 'Database Systems', 'Software Engineering'],
      email: 'sonika.jindal@college.edu',
      phone: '+1 (555) 567-8901',
      office: 'CS Building, Room 205',
      linkedin: 'https://linkedin.com/in/Dr.SonikaJindal',
      googleScholar: 'https://scholar.google.com/citations?user=ghi789',
      experience: '10 years',
      qualifications: ['Ph.D. Computer Science', 'M.Tech Software Engineering'],
      researchAreas: ['Software Architecture', 'Web Technologies']
    },
    {
      id: '1',
      name: 'Prof. Daljeet Kaur',
      designation: 'Professor & Head',
      department: 'Computer Science',
      subjects: ['Data Structures', 'Algorithms', 'Machine Learning'],
      email: 'daljeet.kaur@college.edu',
      phone: '+1 (555) 123-4567',
      office: 'CS Building, Room 301',
      linkedin: 'https://linkedin.com/in/daljeetkaur',
      googleScholar: 'https://scholar.google.com/citations?user=abc123',
      experience: '15 years',
      qualifications: ['Ph.D. Computer Science', 'M.Tech AI'],
      researchAreas: ['Machine Learning', 'Data Mining', 'AI Ethics']
    },
    {
      id: '2',
      name: 'Dr. Kulbhusan Sir',
      designation: 'Associate Professor',
      department: 'Mathematics',
      subjects: ['Calculus', 'Linear Algebra', 'Statistics'],
      email: 'Kulbhusan@college.edu',
      phone: '+1 (555) 234-5678',
      office: 'Math Building, Room 205',
      linkedin: 'https://linkedin.com/in/KulbhusanSir',
      experience: '12 years',
      qualifications: ['Ph.D. Mathematics', 'M.Sc. Applied Math'],
      researchAreas: ['Applied Mathematics', 'Statistical Analysis']
    },
    {
      id: '3',
      name: 'Prof. Ramandeep Mam',
      designation: 'Assistant Professor',
      department: 'Chemistry',
      subjects: ['Organic Chemistry', 'Biochemistry', 'Lab Techniques'],
      email: 'ramandeep@college.edu',
      phone: '+1 (555) 345-6789',
      office: 'Chemistry Lab, Room 102',
      googleScholar: 'https://scholar.google.com/citations?user=def456',
      experience: '8 years',
      qualifications: ['Ph.D. Chemistry', 'M.Sc. Organic Chemistry'],
      researchAreas: ['Organic Synthesis', 'Green Chemistry']
    },
    {
      id: '4',
      name: 'Prof. Jasveer Mam',
      designation: 'Professor',
      department: 'Physics',
      subjects: ['Quantum Physics', 'Thermodynamics', 'Electromagnetism'],
      email: 'david.kumar@college.edu',
      phone: '+1 (555) 456-7890',
      office: 'Physics Building, Room 401',
      
      linkedin: 'https://linkedin.com/in/davidkumar',
      experience: '20 years',
      qualifications: ['Ph.D. Physics', 'M.Sc. Theoretical Physics'],
      researchAreas: ['Quantum Mechanics', 'Particle Physics']
    },
 
  ];

  useEffect(() => {
    setFaculty(sampleFaculty);
    setFilteredFaculty(sampleFaculty);
  }, []);

  useEffect(() => {
    filterFaculty();
  }, [faculty, filters]);

  const filterFaculty = () => {
    let filtered = faculty;
    
    if (filters.department) {
      filtered = filtered.filter(f => f.department === filters.department);
    }
    if (filters.search) {
      filtered = filtered.filter(f => 
        f.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        f.subjects.some(s => s.toLowerCase().includes(filters.search.toLowerCase())) ||
        f.department.toLowerCase().includes(filters.search.toLowerCase())
      );
    }
    
    setFilteredFaculty(filtered);
  };

  const departments = [...new Set(faculty.map(f => f.department))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-poppins font-bold gradient-text mb-4">
            👨‍🏫 Faculty Directory
          </h1>
          <p className="text-xl text-gray-600 font-inter">
            Meet our distinguished faculty members and their expertise
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-2xl shadow-lg mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="🔍 Search faculty, subjects, or departments..."
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-colors font-inter"
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              />
            </div>
            <select
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-colors font-inter"
              value={filters.department}
              onChange={(e) => setFilters({ ...filters, department: e.target.value })}
            >
              <option value="">🏢 All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* Faculty Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFaculty.map((member, index) => (
            <FacultyCard key={member.id} member={member} delay={index * 0.1} />
          ))}
        </div>

        {filteredFaculty.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-6xl mb-4">👨‍🏫</div>
            <h3 className="text-2xl font-poppins font-semibold text-gray-600 mb-2">No faculty found</h3>
            <p className="text-gray-500 font-inter">Try adjusting your search filters</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

const FacultyCard = ({ member, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
    >
      <div className="p-6">
        {/* Profile Header */}
        <div className="flex items-center mb-4">
          <Avatar
            src={member.photo}
            alt={member.name}
            sx={{ width: 80, height: 80 }}
            className="mr-4"
          />
          <div>
            <h3 className="text-xl font-poppins font-bold text-gray-800">{member.name}</h3>
            <p className="text-primary font-semibold">{member.designation}</p>
            <Chip 
              label={member.department} 
              size="small" 
              className="bg-gradient-to-r from-primary to-secondary text-white mt-1"
            />
          </div>
        </div>

        {/* Subjects */}
        <div className="mb-4">
          <h4 className="font-semibold text-gray-700 mb-2 flex items-center">
            <BookOpen className="h-4 w-4 mr-1" />
            Subjects
          </h4>
          <div className="flex flex-wrap gap-1">
            {member.subjects.map((subject, index) => (
              <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                {subject}
              </span>
            ))}
          </div>
        </div>

        {/* Experience & Qualifications */}
        <div className="mb-4 space-y-2">
          <div className="flex items-center text-sm text-gray-600">
            <Award className="h-4 w-4 mr-2 text-yellow-500" />
            <span>{member.experience} experience</span>
          </div>
          <div className="text-xs text-gray-500">
            {member.qualifications.join(' • ')}
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <Mail className="h-4 w-4 mr-2 text-blue-500" />
            <a href={`mailto:${member.email}`} className="hover:text-primary">
              {member.email}
            </a>
          </div>
          {member.phone && (
            <div className="flex items-center text-sm text-gray-600">
              <Phone className="h-4 w-4 mr-2 text-green-500" />
              <span>{member.phone}</span>
            </div>
          )}
          {member.office && (
            <div className="flex items-center text-sm text-gray-600">
              <MapPin className="h-4 w-4 mr-2 text-red-500" />
              <span>{member.office}</span>
            </div>
          )}
        </div>

        {/* Links */}
        <div className="flex space-x-2">
          {member.linkedin && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
          {member.googleScholar && (
            <a
              href={member.googleScholar}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              <Users className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Faculty;