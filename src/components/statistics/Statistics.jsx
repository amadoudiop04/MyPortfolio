import React from "react";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";

const Statistics = () => {
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.1 });

  const stats = [
    { number: "2+", label: "Years of learning", icon: "💼", gradient: "from-blue-500 to-sky-600" },
    { number: "10+", label: "Projects completed", icon: "🚀", gradient: "from-sky-500 to-blue-600" },
    { number: "15+", label: "Technologies", icon: "⚡", gradient: "from-blue-400 to-sky-500" },
    { number: "100%", label: "Passionate", icon: "🔥", gradient: "from-blue-500 to-blue-500" },
  ];

  return (
    <section className="py-16 px-4 sm:px-8" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`fall-item ${isVisible ? "fall-in" : ""} group relative bg-white dark:bg-gradient-to-br dark:from-slate-800/80 dark:to-slate-900/80 backdrop-blur-lg border border-slate-300 dark:border-slate-700/50 rounded-2xl p-8 shadow-md hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-[box-shadow,transform] duration-300 text-center overflow-hidden`}
              style={{ transitionDelay: `${index * 110}ms` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className={`absolute inset-0 bg-gradient-to-r ${stat.gradient} blur-xl opacity-20`} />
              </div>

              <div className="relative z-10">
                <div className="text-5xl sm:text-6xl mb-4 group-hover:scale-125 transition-transform duration-300 animate-float">
                  {stat.icon}
                </div>
                <div className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-blue-700 to-sky-600 dark:from-blue-300 dark:to-sky-400 bg-clip-text text-transparent mb-3">
                  {stat.number}
                </div>
                <div className="text-slate-600 dark:text-slate-300 font-medium text-sm">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
