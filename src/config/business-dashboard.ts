export type DashboardSection =
  | "Overview"
  | "Clients"
  | "Projects"
  | "Tasks"
  | "Analytics"
  | "Automations"
  | "AI Insights";

export type DashboardView = DashboardSection | "Search workspace" | "Settings";
export type ProjectStatus = "On track" | "At risk";
export type TaskPriority = "Low" | "Medium" | "High";
export type TaskDue = "Today" | "Tomorrow" | "14 Dec" | "18 Dec";
export type TaskFilter = "All" | "Open" | "Completed";
export type ProjectFilter = "All" | ProjectStatus;
export type RevenuePeriod = "This month" | "Last month";

export type DashboardProject = {
  id: string;
  name: string;
  client: string;
  progress: number;
  status: ProjectStatus;
  due: string;
  lead: string;
};

export type DashboardClient = {
  id: string;
  name: string;
  initials: string;
  projectId: string;
};

export type DashboardTask = {
  id: string;
  name: string;
  projectId: string | null;
  due: TaskDue;
  priority: TaskPriority;
  completed: boolean;
};

export type DashboardAutomation = {
  id: "deadline-reminders" | "weekly-reports" | "client-follow-ups";
  name: string;
  description: string;
  enabled: boolean;
};

export const DASHBOARD_DATE = "Saturday, 12 December 2026";

export const DASHBOARD_PROJECTS: readonly DashboardProject[] = [
  {
    id: "client-portal",
    name: "Client Portal",
    client: "Northline Group",
    progress: 75,
    status: "On track",
    due: "24 Dec",
    lead: "Maya",
  },
  {
    id: "website-refresh",
    name: "Website Refresh",
    client: "Cedar Studio",
    progress: 45,
    status: "At risk",
    due: "20 Dec",
    lead: "Rami",
  },
  {
    id: "operations-setup",
    name: "Operations Setup",
    client: "Forma Collective",
    progress: 60,
    status: "On track",
    due: "28 Dec",
    lead: "Nour",
  },
  {
    id: "reporting-system",
    name: "Reporting System",
    client: "Atlas Trading",
    progress: 90,
    status: "On track",
    due: "30 Dec",
    lead: "Karim",
  },
];

export const DASHBOARD_CLIENTS: readonly DashboardClient[] = [
  { id: "northline-group", name: "Northline Group", initials: "NG", projectId: "client-portal" },
  { id: "cedar-studio", name: "Cedar Studio", initials: "CS", projectId: "website-refresh" },
  { id: "forma-collective", name: "Forma Collective", initials: "FC", projectId: "operations-setup" },
  { id: "atlas-trading", name: "Atlas Trading", initials: "AT", projectId: "reporting-system" },
];

export const INITIAL_DASHBOARD_TASKS: readonly DashboardTask[] = [
  {
    id: "finalize-client-presentation",
    name: "Finalize client presentation",
    projectId: "website-refresh",
    due: "Today",
    priority: "High",
    completed: false,
  },
  {
    id: "review-project-requirements",
    name: "Review project requirements",
    projectId: "client-portal",
    due: "Tomorrow",
    priority: "Medium",
    completed: false,
  },
  {
    id: "send-revised-quotation",
    name: "Send revised quotation",
    projectId: "operations-setup",
    due: "14 Dec",
    priority: "High",
    completed: false,
  },
  {
    id: "prepare-monthly-report",
    name: "Prepare monthly report",
    projectId: "reporting-system",
    due: "18 Dec",
    priority: "Medium",
    completed: false,
  },
];

export const INITIAL_DASHBOARD_AUTOMATIONS: readonly DashboardAutomation[] = [
  {
    id: "deadline-reminders",
    name: "Deadline reminders",
    description: "Remind the team about upcoming tasks.",
    enabled: true,
  },
  {
    id: "weekly-reports",
    name: "Weekly reports",
    description: "Prepare a weekly progress summary.",
    enabled: true,
  },
  {
    id: "client-follow-ups",
    name: "Client follow-ups",
    description: "Remind the team about pending responses.",
    enabled: false,
  },
];

export const MONTHLY_REVENUE = [
  { month: "Jul", value: 15800 },
  { month: "Aug", value: 18400 },
  { month: "Sep", value: 17900 },
  { month: "Oct", value: 21000 },
  { month: "Nov", value: 22400 },
  { month: "Dec", value: 24850 },
] as const;

export const REVENUE_PERIODS = {
  "This month": {
    amount: 24850,
    support: "+10.9% this month",
    points: [5400, 5900, 6550, 7000],
  },
  "Last month": {
    amount: 22400,
    support: "November",
    points: [4400, 5150, 6000, 6850],
  },
} as const;

export const RECENT_ACTIVITY = [
  { id: "activity-1", text: "Maya updated Client Portal", time: "2 hours ago", type: "project" },
  { id: "activity-2", text: "Rami completed a task", time: "4 hours ago", type: "task" },
  { id: "activity-3", text: "New client added", time: "Yesterday", type: "client" },
] as const;

export function freshDashboardTasks(): DashboardTask[] {
  return INITIAL_DASHBOARD_TASKS.map((task) => ({ ...task }));
}

export function freshDashboardAutomations(): DashboardAutomation[] {
  return INITIAL_DASHBOARD_AUTOMATIONS.map((automation) => ({ ...automation }));
}
