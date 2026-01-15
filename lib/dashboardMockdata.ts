/* =======================
   TYPES
======================= */

export interface User {
  name: string;
  role: string;
  greeting: string;
}

export interface ChartDataPoint {
  week: string;
  uiux: number;
  sql: number;
  csharp: number;
}

export interface SummaryStat {
  label: string;
  color: string;
}

export interface Task {
  id: number;
  title: string;
  completed: boolean;
}

export interface Course {
  id: number;
  title: string;
  progress: number;
  bg: string;
}

export interface WeeklyDataset {
  label: string;
  data: number[];
  color: string;
}

export interface WeeklyStats {
  labels: string[];
  datasets: WeeklyDataset[];
}

export interface ClassActivity {
  label: string;
  color: string;
}

export interface OverallPerformance {
  value: number;
}

export interface OverallCourses {
  completed: number;
  total: number;
  progress: number;
}

export interface ExploreCard {
  title: string;
  cta: string;
}

/* =======================
   DATA
======================= */

export const user: User = {
  name: "Mustapha Hussein",
  role: "Student",
  greeting: "Hello, student",
};

export const chartData: ChartDataPoint[] = [
  { week: "Week 1", uiux: 90, sql: 40, csharp: 100 },
  { week: "Week 2", uiux: 50, sql: 70, csharp: 80 },
  { week: "Week 3", uiux: 100, sql: 50, csharp: 70 },
  { week: "Week 4", uiux: 80, sql: 90, csharp: 75 },
  { week: "Week 5", uiux: 60, sql: 30, csharp: 70 },
];

export const summaryStats: SummaryStat[] = [
  { label: "Class Attendance", color: "bg-[#9C27B0]" },
  { label: "Projects", color: "bg-[#2196F3]" },
  { label: "Homework submissions", color: "bg-[#8BC34A]" },
];

export const tasks: Task[] = [
  { id: 1, title: "Create a C# code", completed: true },
  { id: 2, title: "Design a Landing Page", completed: false },
  { id: 3, title: "Test your prototype", completed: false },
];

export const courses: Course[] = [
  {
    id: 1,
    title: "Introduction to UIUX Design",
    progress: 70,
    bg: "bg-[#B2DFDB]",
  },
  {
    id: 2,
    title: "Introduction to SQL",
    progress: 70,
    bg: "bg-[#BBDEFB]",
  },
  {
    id: 3,
    title: "C# (.Net)",
    progress: 70,
    bg: "bg-[#E1BEE7]",
  },
];

export const weeklyStats: WeeklyStats = {
  labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
  datasets: [
    {
      label: "Class Attendance",
      data: [90, 80, 70, 75, 70],
      color: "#9C27B0",
    },
    {
      label: "Projects",
      data: [85, 50, 100, 80, 60],
      color: "#2196F3",
    },
    {
      label: "Homework Submissions",
      data: [40, 70, 50, 90, 30],
      color: "#8BC34A",
    },
  ],
};

export const classActivities: ClassActivity[] = [
  { label: "Class Attendance", color: "#9C27B0" },
  { label: "Projects", color: "#2196F3" },
  { label: "Homework submissions", color: "#8BC34A" },
];

export const overallPerformance: OverallPerformance = {
  value: 73.5,
};

export const overallCourses: OverallCourses = {
  completed: 0,
  total: 3,
  progress: 3,
};

export const exploreCard: ExploreCard = {
  title:
    "Explore variety of courses we offer, and discover how they can help you enhance your knowledge, develop new skills, and advance your career to the next level.",
  cta: "Explore courses",
};
