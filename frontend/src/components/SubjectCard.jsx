import React from "react";
import {
  ArrowRight,
  Code,
  FileJson,
  Atom,
  Cpu,
  Terminal,
  Coffee,
} from "lucide-react";
import { Link } from "react-router-dom";

// Icon mapping helper
const getIcon = (iconName) => {
  const icons = {
    Code: Code,
    FileJson: FileJson,
    Atom: Atom,
    Cpu: Cpu,
    Snake: Terminal,
    Coffee: Coffee,
  };
  return icons[iconName] || Code;
};

const SubjectCard = ({ subject }) => {
  const Icon = getIcon(subject.icon);

  return (
    <Link
      to={`/learn/${subject.slug}`}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gray-900 p-8 ring-1 ring-white/10 transition-all duration-500 hover:ring-2 hover:ring-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/20 hover:-translate-y-2"
    >
      {/* Gradient Blob Background Effect */}
      <div
        className={`absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br ${subject.gradient} opacity-20 blur-3xl transition-all duration-500 group-hover:opacity-40 group-hover:scale-150`}
      ></div>

      <div className="relative z-10">
        <div
          className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${subject.gradient} shadow-lg`}
        >
          <Icon className="h-7 w-7 text-white" />
        </div>

        <h3 className="mb-3 text-2xl font-bold text-white tracking-tight">
          {subject.title}
        </h3>

        <p className="text-gray-400 leading-relaxed">{subject.description}</p>
      </div>

      <div className="relative z-10 mt-8 flex items-center text-sm font-semibold text-cyan-400 transition-all duration-300 group-hover:text-cyan-300">
        Start Learning{" "}
        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
};

export default SubjectCard;
