"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  FaCheckCircle,
  FaExclamationCircle,
  FaCompass,
  FaRegListAlt,
  FaUserCircle,
} from "react-icons/fa";
import { JSX } from "react";

import {
  chartData,
  summaryStats,
  tasks,
  courses,
  overallPerformance,
  overallCourses,
  exploreCard,
} from "../lib/dashboardMockdata";

import Card from "@/components/ui/Card";
import ProgressBar from "@/components/ui/ProgressBar";
import Button from "@/components/ui/Button";

import dashboardBg from "../assets/images/dashboard-bg.jpg.jpg";

import "../app/global.css";

export default function Dashboard(): JSX.Element {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background stays untouched */}
      <img
        src={dashboardBg.src}
        alt="Dashboard background"
        className="absolute inset-1 w-full h-full object-cover opacity-80 pointer-events-none"
      />

      <div className="relative z-10 space-y-3 text-white p-4 mt-2">
        {/* User profile */}

        {/* Top grid: Chart, Summary, Tasks */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-3">
          {/* Chart */}
          <Card className="xl:col-span-2 bg-white p-2 rounded-md shadow-md h-40 lg:h-45">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <XAxis
                  dataKey="week"
                  stroke="#A0A0A0"
                  tick={{ fill: "#808080", fontSize: 8 }}
                />
                <YAxis
                  stroke="#A0A0A0"
                  tick={{ fill: "#808080", fontSize: 8 }}
                />
                <Tooltip
                  cursor={{ strokeDasharray: "3 3" }}
                  contentStyle={{
                    backgroundColor: "rgba(255,255,255,0.9)",
                    borderRadius: 4,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="uiux"
                  stroke="#9C27B0"
                  strokeWidth={2}
                  dot={{ r: 2 }}
                />
                <Line
                  type="monotone"
                  dataKey="sql"
                  stroke="#2196F3"
                  strokeWidth={2}
                  dot={{ r: 2 }}
                />
                <Line
                  type="monotone"
                  dataKey="csharp"
                  stroke="#8BC34A"
                  strokeWidth={2}
                  dot={{ r: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Summary */}
          <Card className="bg-yellow-400 border border-black p-2 rounded-md flex flex-col gap-2 h-40 lg:h-45">
            {/* Stats legend */}
            <div className="flex flex-col gap-1">
              {summaryStats.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-1 px-1.5 py-0.5 border border-black rounded-sm text-[10px]"
                >
                  <span className={`w-2 h-2 rounded-full ${item.color}`} />
                  <span className="font-semibold">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Circular percentage with remaining */}
            <div className="flex justify-center mt-auto">
              <div className="relative w-12 h-12 flex items-center justify-center">
                {/* Outer remaining ring */}
                <svg className="absolute w-full h-full">
                  <circle
                    r="20"
                    cx="50%"
                    cy="50%"
                    strokeWidth="5"
                    fill="transparent"
                    className="text-gray-300"
                    stroke="currentColor"
                  />
                  <circle
                    r="20"
                    cx="50%"
                    cy="50%"
                    strokeWidth="4"
                    fill="transparent"
                    stroke="currentColor"
                    strokeDasharray={125.6} // 2 * PI * 20
                    strokeDashoffset={
                      125.6 - (125.6 * overallPerformance.value) / 100
                    }
                    strokeLinecap="round"
                    className="text-black"
                  />
                </svg>

                {/* Center number */}
                <div className="absolute w-10 h-10 rounded-full bg-black flex items-center justify-center text-white font-bold text-[10px]">
                  {overallPerformance.value}%
                </div>
              </div>
            </div>
          </Card>

          {/* Tasks */}
          <Card className="bg-green-300 border p-2 h-40 transition-shadow hover:shadow-lg">
            <div className="text-gray-900">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-semibold text-xs">Tasks</h3>
                <Button
                  size="sm"
                  variant="outline"
                  className="flex text-black border border-gray-900 bg-white items-center gap-1 text-[9px]"
                >
                  <FaRegListAlt /> View all
                </Button>
              </div>

              <div className="space-y-1">
                {tasks.map((task, i) => (
                  <div
                    key={task.id}
                    className="flex items-center justify-between bg-white border border-black rounded-sm px-2 py-0.5 text-[9px] hover:bg-gray-50"
                  >
                    <span>
                      {i + 1}. {task.title}
                    </span>
                    {task.completed ? (
                      <FaCheckCircle className="text-green-700" />
                    ) : (
                      <FaExclamationCircle className="text-red-600" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* ===== COURSES + EXPLORE ===== */}
        <section className="flex flex-col lg:flex-row gap-2">
          {/* LEFT */}
          <div className="flex-1 flex flex-col gap-2">
            <div>
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-semibold text-xs bg-white p-1.5 rounded-sm text-black">
                  Enrolled courses
                </h3>
                <Button
                  size="sm"
                  variant="outline"
                  className="gap-1 bg-white text-[9px]"
                >
                  <FaRegListAlt /> View all
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                {courses.map((course, idx) => (
                  <Card
                    key={course.id}
                    className={`${course.bg} p-1.5 rounded-sm border border-gray-900 h-44 flex justify-between transition-transform hover:-translate-y-0.5`}
                  >
                    <div className="flex flex-col justify-between">
                      <img
                        src={`https://picsum.photos/24/24?random=${idx}`}
                        className="w-5 h-5 rounded"
                        alt=""
                      />
                      <h4 className="font-semibold text-black text-[14px] leading-tight">
                        {course.title}
                      </h4>
                      <div className="flex -space-x-1">
                        {[1, 2, 3].map((i) => (
                          <img
                            key={i}
                            src={`https://picsum.photos/24/24?random=${
                              idx + i
                            }`}
                            className="w-5 h-5 rounded-full border border-white"
                            alt=""
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col justify-between items-end">
                      <div className="flex flex-col gap-[1.5px]">
                        <span className="w-1 h-1 bg-black rounded-full" />
                        <span className="w-1 h-1 bg-black rounded-full" />
                        <span className="w-1 h-1 bg-black rounded-full" />
                      </div>

                      <div className="relative w-5 h-5 flex items-center justify-center">
                        <svg className="w-full h-full">
                          <circle
                            r="9"
                            cx="50%"
                            cy="50%"
                            strokeWidth="2"
                            fill="transparent"
                            className="text-gray-300"
                            stroke="currentColor"
                          />
                          <circle
                            r="9"
                            cx="50%"
                            cy="50%"
                            strokeWidth="2"
                            fill="transparent"
                            stroke="currentColor"
                            strokeDasharray={56.5}
                            strokeDashoffset={
                              56.5 - (56.5 * course.progress) / 100
                            }
                            className="text-black"
                          />
                        </svg>

                        {/* Centered percentage */}
                        <span className="absolute text-[6px] font-bold text-black top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                          {course.progress}%
                        </span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <Card className="bg-yellow-200 border border-black p-1.5 rounded-md">
              <h4 className="font-semibold text-black text-[9px] mb-1">
                Overall course completion
              </h4>
              <ProgressBar
                value={overallCourses.progress}
                className="h-1.5 [&>div]:bg-yellow-400"
              />
              <p className="text-[8px] text-black mt-1">
                Total courses: {overallCourses.completed} of{" "}
                {overallCourses.total}
              </p>
            </Card>
          </div>

          {/* RIGHT */}
          <div className="w-full lg:w-[30%]">
            <Card className="p-2.5 bg-white rounded-md h-full flex flex-col items-center gap-3 transition-shadow hover:shadow-lg">
              <div className="w-8 h-8 rounded-full bg-[#3b000f] text-white flex items-center justify-center">
                <FaCompass className="text-base" />
              </div>

              <p className="text-center text-gray-800 text-sm my-1 font-bold">
                {exploreCard.title}
              </p>

              <Button className="bg-[#3b000f] hover:bg-[#660000] text-[9px] px-2 py-0.5">
                {exploreCard.cta}
              </Button>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
