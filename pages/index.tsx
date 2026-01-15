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

import '../app/global.css'

export default function Dashboard(): JSX.Element {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <img
        src={dashboardBg.src}
        alt="Dashboard background"
        className="absolute inset-1 w-full h-full object-cover opacity-80 pointer-events-none"
      />

      <div className="relative z-10 space-y-4 text-white p-5 mt-2">
        <div className="flex justify-end">
          <div className="flex items-center gap-3">
            <FaUserCircle className="text-white text-3xl" />
            <div className="text-right leading-tight">
              <p className="text-sm text-white font-medium">Mustapha Hussein</p>
              <p className="text-xs opacity-80 text-white">Student</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
          {/* Chart */}
          <Card className="xl:col-span-2 bg-white p-3 rounded-md shadow-md h-55 transition-shadow hover:shadow-lg">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <XAxis
                  dataKey="week"
                  stroke="#A0A0A0"
                  tick={{ fill: "#808080", fontSize: 9 }}
                />
                <YAxis
                  stroke="#A0A0A0"
                  tick={{ fill: "#808080", fontSize: 9 }}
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
          <Card className="bg-yellow-400 border border-black p-3 rounded-md flex flex-col gap-3 h-55 transition-shadow hover:shadow-lg">
            <div className="flex flex-col gap-1.5">
              {summaryStats.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-1.5 px-2 py-0.5 border border-black rounded-sm text-[11px]"
                >
                  <span className={`w-2 h-2 rounded-full ${item.color}`} />
                  <span className="font-semibold">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-center mt-auto">
              <div className="relative w-14 h-14 flex items-center justify-center">
                <div className="absolute w-12 h-12 rounded-full bg-black flex items-center justify-center text-white font-bold text-xs">
                  {overallPerformance.value}
                </div>
                <svg className="w-full h-full -rotate-90">
                  <circle
                    r="26"
                    cx="50%"
                    cy="50%"
                    strokeWidth="3"
                    fill="transparent"
                    className="text-gray-300"
                    stroke="currentColor"
                  />
                  <circle
                    r="26"
                    cx="50%"
                    cy="50%"
                    strokeWidth="3"
                    fill="transparent"
                    stroke="currentColor"
                    strokeDasharray="163.4"
                    strokeDashoffset={
                      163.4 - (163.4 * overallPerformance.value) / 100
                    }
                    strokeLinecap="round"
                    className="text-white"
                  />
                </svg>
              </div>
            </div>
          </Card>

          {/* Tasks */}
          <Card className="col-span-1 bg-green-300 border p-2 h-55 transition-shadow hover:shadow-lg">
            <div className="text-gray-900">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-sm">Tasks</h3>
                <Button
                  size="sm"
                  variant="outline"
                  className="flex text-black border border-gray-900 bg-white items-center gap-1 text-xs"
                >
                  <FaRegListAlt /> View all
                </Button>
              </div>

              <div className="space-y-1.5">
                {tasks.map((task, i) => (
                  <div
                    key={task.id}
                    className="flex items-center justify-between bg-white border border-black rounded-sm px-2 py-1 text-xs hover:bg-gray-50"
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
        <section className="flex flex-col lg:flex-row gap-3">
          {/* LEFT */}
          <div className="flex-1 flex flex-col gap-3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-sm bg-white p-2 rounded-sm text-black">
                  Enrolled courses
                </h3>
                <Button
                  size="sm"
                  variant="outline"
                  className="gap-1 bg-white text-xs"
                >
                  <FaRegListAlt /> View all
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {courses.map((course, idx) => (
                  <Card
                    key={course.id}
                    className={`${course.bg} p-2 rounded-sm border border-gray-900 h-50 flex justify-between transition-transform hover:-translate-y-[2px]`}
                  >
                    <div className="flex flex-col justify-between">
                      <img
                        src={`https://picsum.photos/24/24?random=${idx}`}
                        className="w-6 h-6 rounded"
                        alt=""
                      />
                      <h4 className="font-semibold text-black text-[18px] leading-tight">
                        {course.title}
                      </h4>
                      <div className="flex -space-x-1">
                        {[1, 2, 3].map((i) => (
                          <img
                            key={i}
                            src={`https://picsum.photos/24/24?random=${
                              idx + i
                            }`}
                            className="w-6 h-6 rounded-full border border-white"
                            alt=""
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col justify-between items-end">
                      <div className="flex flex-col gap-[2px]">
                        <span className="w-1 h-1 bg-black rounded-full" />
                        <span className="w-1 h-1 bg-black rounded-full" />
                        <span className="w-1 h-1 bg-black rounded-full" />
                      </div>

                      <div className="relative w-6 h-6">
                        <svg className="w-full h-full">
                          <circle
                            r="10"
                            cx="12"
                            cy="12"
                            strokeWidth="2.5"
                            fill="transparent"
                            className="text-gray-300"
                            stroke="currentColor"
                          />
                          <circle
                            r="10"
                            cx="12"
                            cy="12"
                            strokeWidth="2.5"
                            fill="transparent"
                            stroke="currentColor"
                            strokeDasharray={62.8}
                            strokeDashoffset={
                              62.8 - (62.8 * course.progress) / 100
                            }
                            className="text-black"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-black">
                          {course.progress}%
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <Card className="bg-yellow-200 border border-black p-2 rounded-md">
              <h4 className="font-semibold text-black text-xs mb-1">
                Overall course completion
              </h4>
              <ProgressBar
                value={overallCourses.progress}
                className="h-2 [&>div]:bg-yellow-400"
              />
              <p className="text-[9px] text-black mt-1">
                Total courses: {overallCourses.completed} of{" "}
                {overallCourses.total}
              </p>
            </Card>
          </div>

          {/* RIGHT */}
          <div className="w-full lg:w-[30%]">
            <Card className="p-3 bg-white rounded-md h-full flex flex-col items-center gap-5 transition-shadow hover:shadow-lg">
              <div className="w-10 h-10 rounded-full bg-[#3b000f] text-white flex items-center justify-center">
                <FaCompass className="text-lg" />
              </div>

              <p className="text-center text-gray-800 text-md my-2 font-bold">
                {exploreCard.title}
              </p>

              <Button className="bg-[#3b000f] hover:bg-[#660000] text-xs">
                {exploreCard.cta}
              </Button>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
