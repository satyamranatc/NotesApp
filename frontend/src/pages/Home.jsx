import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import SubjectCard from "../components/SubjectCard";

const Home = () => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/subjects");
        setSubjects(res.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching subjects:", error);
        setLoading(false);
      }
    };

    fetchSubjects();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-cyan-500/30">
      <Navbar />

      <main className="relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[1000px] rounded-full bg-cyan-500/20 blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          {/* Hero Section */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h1 className="text-5xl md:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-500 mb-6 tracking-tight">
              Master the Art of <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600">
                Modern Coding
              </span>
            </h1>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed font-light">
              Premium notes, interactive examples, and professional-grade
              explanations for the modern developer.
            </p>
            <div className="flex justify-center gap-4">
              <button className="px-8 py-4 rounded-full bg-white text-black font-bold text-sm tracking-wide hover:scale-105 transition-transform">
                Get Started
              </button>
              <button className="px-8 py-4 rounded-full bg-white/5 text-white border border-white/10 font-bold text-sm tracking-wide hover:bg-white/10 transition-colors">
                View All Courses
              </button>
            </div>
          </div>

          {/* Grid Section */}
          {loading ? (
            <div className="text-center text-gray-500 py-20">
              Loading amazing content...
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {subjects.map((subject) => (
                <SubjectCard key={subject._id} subject={subject} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Home;
