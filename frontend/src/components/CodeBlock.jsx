import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

const CodeBlock = ({ code, language }) => {
  // language prop can be used for more specific highlighting later
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-8 overflow-hidden rounded-2xl bg-[#0d1117] border border-gray-800 shadow-2xl">
      {/* Mac-style Window Header */}
      <div className="flex items-center justify-between border-b border-gray-800 bg-[#161b22] px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-red-500/80"></div>
          <div className="h-3 w-3 rounded-full bg-yellow-500/80"></div>
          <div className="h-3 w-3 rounded-full bg-green-500/80"></div>
        </div>
        <div className="text-xs font-medium text-gray-500 uppercase tracking-wider">
          {language || "code"}
        </div>
        <button
          onClick={handleCopy}
          className="group flex items-center gap-1.5 rounded-md bg-gray-800/50 px-2 py-1 text-xs text-gray-400 hover:bg-gray-700 hover:text-white transition-all"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-green-400" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      {/* Code Content */}
      <div className="overflow-x-auto p-6">
        <pre className="font-mono text-sm leading-relaxed text-gray-300">
          <code>
            {/* Simple syntax coloring logic simulation or just raw text styled nicely */}
            {/* For true 'Epic' feel without heavy libraries, we rely on the clean typography and container aesthetics */}
            {code}
          </code>
        </pre>
      </div>
    </div>
  );
};

export default CodeBlock;
