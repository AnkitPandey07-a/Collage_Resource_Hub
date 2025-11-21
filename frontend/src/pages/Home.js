import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, MessageCircle, Upload, Users, Shield, Star, TrendingUp, Award, Zap } from 'lucide-react';
import { Fab } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-primary via-purple-600 to-secondary text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative max-w-7xl mx-auto px-4 text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-6"
          >
            <BookOpen className="h-16 w-16 text-accent animate-pulse-slow" />
          </motion.div>
          <h1 className="text-6xl font-poppins font-bold mb-6 gradient-text bg-white bg-clip-text text-transparent">
            College Resource Hub
          </h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-2xl mb-8 font-inter"
          >
            🎓 Your one-stop platform for academic excellence and collaboration
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="space-x-6"
          >
            <Link to="/resources" className="bg-accent hover:bg-pink-400 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 inline-flex items-center space-x-2">
              <Star className="h-5 w-5" />
              <span>Browse Resources</span>
            </Link>
            <Link to="/register" className="bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 inline-flex items-center space-x-2">
              <Zap className="h-5 w-5" />
              <span>Get Started</span>
            </Link>
          </motion.div>
        </motion.div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 animate-float">
          <div className="bg-white bg-opacity-20 p-4 rounded-full">
            <Calendar className="h-8 w-8 text-white" />
          </div>
        </div>
        <div className="absolute top-32 right-16 animate-float" style={{animationDelay: '2s'}}>
          <div className="bg-white bg-opacity-20 p-4 rounded-full">
            <MessageCircle className="h-8 w-8 text-white" />
          </div>
        </div>
        <div className="absolute bottom-20 left-20 animate-float" style={{animationDelay: '4s'}}>
          <div className="bg-white bg-opacity-20 p-4 rounded-full">
            <Upload className="h-8 w-8 text-white" />
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-poppins font-bold gradient-text mb-4">✨ Platform Features</h2>
            <p className="text-xl text-gray-600 font-inter">Discover powerful tools designed for academic success</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<BookOpen className="h-12 w-12" />}
              title="📚 Resource Library"
              description="Access 1000+ curated notes, assignments, books, and academic materials with smart categorization."
              gradient="from-blue-400 to-purple-500"
              delay={0.1}
            />
            <FeatureCard
              icon={<Calendar className="h-12 w-12" />}
              title="📅 Event Calendar"
              description="Never miss important events! Interactive calendar with 50+ upcoming workshops and seminars."
              gradient="from-green-400 to-blue-500"
              delay={0.2}
            />
            <FeatureCard
              icon={<MessageCircle className="h-12 w-12" />}
              title="💬 Discussion Forum"
              description="Join 200+ active discussions. Get instant help from peers and faculty members."
              gradient="from-purple-400 to-pink-500"
              delay={0.3}
            />
            <FeatureCard
              icon={<Upload className="h-12 w-12" />}
              title="☁️ Easy Upload"
              description="Drag & drop files or share links instantly. Support for all file types up to 10MB."
              gradient="from-yellow-400 to-orange-500"
              delay={0.4}
            />
            <FeatureCard
              icon={<Users className="h-12 w-12" />}
              title="👨🏫 Faculty Directory"
              description="Connect with 50+ expert faculty members. View profiles, contact info, and research areas."
              gradient="from-indigo-400 to-purple-500"
              delay={0.5}
            />
            <FeatureCard
              icon={<Shield className="h-12 w-12" />}
              title="🔒 Content Moderation"
              description="AI-powered content filtering with admin oversight ensures high-quality resources."
              gradient="from-red-400 to-pink-500"
              delay={0.6}
            />
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-poppins font-bold mb-4">📈 Platform Statistics</h2>
            <p className="text-xl opacity-90">Join thousands of students already benefiting from our platform</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <StatCard icon="📚" number="1,247" label="Resources Shared" delay={0.1} />
            <StatCard icon="🎓" number="856" label="Active Students" delay={0.2} />
            <StatCard icon="🎆" number="73" label="Events Organized" delay={0.3} />
            <StatCard icon="💬" number="342" label="Forum Discussions" delay={0.4} />
          </div>
        </div>
        
        {/* Background Animation */}
        <div className="absolute top-10 left-10 animate-bounce-slow opacity-20">
          <TrendingUp className="h-16 w-16" />
        </div>
        <div className="absolute bottom-10 right-10 animate-pulse-slow opacity-20">
          <Award className="h-20 w-20" />
        </div>
      </div>

      {/* CTA Section */}
      {/* CTA Section */}
      <div className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto px-4 text-center"
        >
          <div className="bg-white rounded-3xl shadow-2xl p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-5"></div>
            <div className="relative">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                className="inline-block mb-6"
              >
                <div className="bg-gradient-to-r from-primary to-secondary p-4 rounded-full">
                  <Zap className="h-12 w-12 text-white" />
                </div>
              </motion.div>
              <h2 className="text-4xl font-poppins font-bold gradient-text mb-6">
                🚀 Ready to Transform Your Learning?
              </h2>
              <p className="text-xl text-gray-600 mb-8 font-inter">
                Join our thriving community of <span className="font-bold text-primary">856+ students</span> and faculty sharing knowledge and resources
              </p>
              <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
                <Link 
                  to="/register" 
                  className="bg-gradient-to-r from-primary to-secondary text-white px-10 py-4 rounded-full text-lg font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300 inline-flex items-center space-x-2"
                >
                  <span>🎓 Create Your Account</span>
                </Link>
                <Link 
                  to="/faculty" 
                  className="border-2 border-primary text-primary px-10 py-4 rounded-full text-lg font-semibold hover:bg-primary hover:text-white transition-all duration-300 inline-flex items-center space-x-2"
                >
                  <span>👨🏫 Meet Faculty</span>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Floating Action Button */}
      <Fab
        color="primary"
        aria-label="add"
        className="fixed bottom-6 right-6 z-50"
        component={Link}
        to="/resources"
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)',
            transform: 'scale(1.1)'
          }
        }}
      >
        <AddIcon />
      </Fab>
    </div>
  );
};

const FeatureCard = ({ icon, title, description, gradient, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 text-center group relative overflow-hidden"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
      <div className="relative">
        <motion.div
          whileHover={{ rotate: 360, scale: 1.2 }}
          transition={{ duration: 0.6 }}
          className={`flex justify-center mb-6 p-4 rounded-full bg-gradient-to-br ${gradient} text-white mx-auto w-fit`}
        >
          {icon}
        </motion.div>
        <h3 className="text-2xl font-poppins font-bold mb-4 text-gray-800">{title}</h3>
        <p className="text-gray-600 font-inter leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
};

const StatCard = ({ icon, number, label, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ scale: 1.1 }}
      className="text-center group"
    >
      <div className="text-6xl mb-2 group-hover:animate-bounce">{icon}</div>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: delay + 0.3 }}
        className="text-5xl font-poppins font-bold mb-2"
      >
        {number}
      </motion.div>
      <div className="text-xl font-inter opacity-90">{label}</div>
    </motion.div>
  );
};

export default Home;