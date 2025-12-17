import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import CodeBlock from "../components/CodeBlock";
import { ChevronRight, BookOpen, Menu } from "lucide-react";

const TopicViewer = () => {
  const { slug } = useParams();
  const [subject, setSubject] = useState(null);
  const [selectedTopicIndex, setSelectedTopicIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    const fetchSubject = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/subjects/${slug}`
        );
        setSubject(res.data);
        setLoading(false);
      } catch (error) {
        console.error("Error loading subject:", error);
        setLoading(false);
      }
    };
    fetchSubject();
  }, [slug]);

  if (loading)
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading...
      </div>
    );
  if (!subject)
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Subject not found
      </div>
    );

  const currentTopic = subject.topics[selectedTopicIndex];

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Navbar />

      <div className="flex flex-1 overflow-hidden relative">
        {/* Mobile Sidebar Toggle */}
        <button
          className="md:hidden absolute top-4 left-4 z-50 p-2 bg-gray-800 rounded-md"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Sidebar */}
        <aside
          className={`
            fixed md:static inset-y-0 left-0 z-40 w-72 bg-gray-900/50 backdrop-blur-xl border-r border-gray-800 transform transition-transform duration-300 ease-in-out
            ${
              isSidebarOpen
                ? "translate-x-0"
                : "-translate-x-full md:translate-x-0"
            }
          `}
        >
          <div className="p-6 border-b border-gray-800">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-cyan-500" />
              {subject.title}
            </h2>
          </div>
          <div className="h-full overflow-y-auto py-4">
            {subject.topics.map((topic, index) => (
              <button
                key={index}
                onClick={() => {
                  setSelectedTopicIndex(index);
                  if (window.innerWidth < 768) setIsSidebarOpen(false);
                }}
                className={`w-full text-left px-6 py-4 border-l-2 transition-all duration-200 flex items-center justify-between group
                  ${
                    selectedTopicIndex === index
                      ? "border-cyan-500 bg-cyan-500/10 text-cyan-400"
                      : "border-transparent text-gray-400 hover:text-white hover:bg-white/5"
                  }
                `}
              >
                <span className="font-medium text-sm truncate">
                  {topic.title}
                </span>
                {selectedTopicIndex === index && (
                  <ChevronRight className="h-4 w-4 opacity-50" />
                )}
              </button>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-black p-6 md:p-12 lg:p-16 scroll-smooth">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
                {currentTopic.title}
              </h1>
              <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"></div>
            </div>

            <div className="prose prose-invert prose-lg max-w-none text-gray-400 leading-8 whitespace-pre-line">
              {currentTopic.content}
            </div>

            {currentTopic.code && (
              <div className="mt-12">
                <CodeBlock
                  code={currentTopic.code}
                  language={currentTopic.language}
                />
              </div>
            )}

            {/* Navigation Footer for Topics */}
            <div className="mt-20 flex justify-between items-center border-t border-gray-800 pt-8">
              <button
                disabled={selectedTopicIndex === 0}
                onClick={() => setSelectedTopicIndex((prev) => prev - 1)}
                className="text-sm font-medium text-gray-500 hover:text-white disabled:opacity-30 disabled:hover:text-gray-500 transition-colors"
              >
                &larr; Previous Topic
              </button>
              <button
                disabled={selectedTopicIndex === subject.topics.length - 1}
                onClick={() => setSelectedTopicIndex((prev) => prev + 1)}
                className="text-sm font-medium text-cyan-500 hover:text-cyan-400 disabled:opacity-30 disabled:hover:text-cyan-500 transition-colors"
              >
                Next Topic &rarr;
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default TopicViewer;
