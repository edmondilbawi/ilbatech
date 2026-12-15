"use client";

import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bell,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  Flag,
  FolderKanban,
  Layers3,
  LayoutDashboard,
  Menu,
  Plus,
  RotateCcw,
  Search,
  Settings,
  Sparkles,
  Users,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { type FormEvent, type ReactNode, useRef, useState } from "react";
import {
  DASHBOARD_CLIENTS,
  DASHBOARD_DATE,
  DASHBOARD_PROJECTS,
  MONTHLY_REVENUE,
  RECENT_ACTIVITY,
  REVENUE_PERIODS,
  freshDashboardAutomations,
  freshDashboardTasks,
  type DashboardAutomation,
  type DashboardSection,
  type DashboardTask,
  type DashboardView,
  type ProjectFilter,
  type RevenuePeriod,
  type TaskDue,
  type TaskFilter,
  type TaskPriority,
} from "@/config/business-dashboard";
import { getSitePath } from "@/config/site";
import styles from "./operations-showcase.module.css";

const NAVIGATION_GROUPS: readonly {
  label: string;
  items: readonly { label: DashboardSection; icon: LucideIcon }[];
}[] = [
  {
    label: "Workspace",
    items: [
      { label: "Overview", icon: LayoutDashboard },
      { label: "Clients", icon: Users },
      { label: "Projects", icon: FolderKanban },
      { label: "Tasks", icon: ClipboardList },
    ],
  },
  { label: "Performance", items: [{ label: "Analytics", icon: BarChart3 }] },
  {
    label: "Productivity",
    items: [
      { label: "Automations", icon: Workflow },
      { label: "AI Insights", icon: Sparkles },
    ],
  },
];

const TASK_DATES: readonly TaskDue[] = ["Today", "Tomorrow", "14 Dec", "18 Dec"];
const TASK_PRIORITIES: readonly TaskPriority[] = ["Low", "Medium", "High"];
const PROJECT_FILTERS: readonly ProjectFilter[] = ["All", "On track", "At risk"];
const TASK_FILTERS: readonly TaskFilter[] = ["All", "Open", "Completed"];

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function projectById(projectId: string | null) {
  return DASHBOARD_PROJECTS.find((project) => project.id === projectId);
}

function taskProjectName(task: DashboardTask) {
  return projectById(task.projectId)?.name ?? "General";
}

function pluralize(count: number, singular: string, plural = `${singular}s`) {
  return `${count} ${count === 1 ? singular : plural}`;
}

function SectionHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <header className={styles.sectionHeader}>
      <div>
        <h1>{title}</h1>
        {description ? <p>{description}</p> : null}
      </div>
      {action}
    </header>
  );
}

function FilterButtons<T extends string>({
  label,
  values,
  active,
  onChange,
}: {
  label: string;
  values: readonly T[];
  active: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className={styles.filterButtons} role="group" aria-label={label}>
      {values.map((value) => (
        <button
          type="button"
          aria-pressed={active === value}
          className={active === value ? styles.filterActive : undefined}
          onClick={() => onChange(value)}
          key={value}
        >
          {value}
        </button>
      ))}
    </div>
  );
}

function StatusLabel({ status }: { status: "On track" | "At risk" }) {
  return (
    <span className={`${styles.statusLabel} ${status === "At risk" ? styles.statusRisk : styles.statusPositive}`}>
      <span aria-hidden="true" />
      {status}
    </span>
  );
}

function TaskCheckbox({ task, onToggle }: { task: DashboardTask; onToggle: (taskId: string) => void }) {
  return (
    <input
      className={styles.taskCheckbox}
      type="checkbox"
      checked={task.completed}
      aria-label={`${task.completed ? "Reopen" : "Complete"} ${task.name}`}
      onChange={() => onToggle(task.id)}
    />
  );
}

function RevenueChart({ points, period }: { points: readonly number[]; period: RevenuePeriod }) {
  const xPositions = [58, 222, 386, 550];
  const chartBottom = 184;
  const chartTop = 34;
  const linePoints = points
    .map((value, index) => `${xPositions[index]},${chartBottom - (value / 9000) * (chartBottom - chartTop)}`)
    .join(" ");
  const areaPoints = `${xPositions[0]},${chartBottom} ${linePoints} ${xPositions[xPositions.length - 1]},${chartBottom}`;

  return (
    <svg
      className={styles.revenueChart}
      viewBox="0 0 600 230"
      role="img"
      aria-label={`${period} weekly revenue: ${points.map((value, index) => `Week ${index + 1} ${formatCurrency(value)}`).join(", ")}`}
    >
      {[0, 3000, 6000, 9000].map((value) => {
        const y = chartBottom - (value / 9000) * (chartBottom - chartTop);
        return (
          <g key={value}>
            <line x1="58" y1={y} x2="550" y2={y} className={styles.chartGridline} />
            <text x="4" y={y + 4} className={styles.chartAxisText}>
              {value === 0 ? "$0" : `$${value / 1000}k`}
            </text>
          </g>
        );
      })}
      <polygon points={areaPoints} className={styles.chartArea} />
      <polyline points={linePoints} className={styles.chartLine} />
      {points.map((value, index) => {
        const y = chartBottom - (value / 9000) * (chartBottom - chartTop);
        return (
          <g key={value}>
            <circle cx={xPositions[index]} cy={y} r="4" className={styles.chartPoint} />
            <text x={xPositions[index]} y="215" textAnchor="middle" className={styles.chartAxisText}>
              Week {index + 1}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function OperationsShowcase() {
  const nextTaskId = useRef(1);
  const [view, setView] = useState<DashboardView>("Overview");
  const [tasks, setTasks] = useState<DashboardTask[]>(freshDashboardTasks);
  const [automations, setAutomations] = useState<DashboardAutomation[]>(freshDashboardAutomations);
  const [revenuePeriod, setRevenuePeriod] = useState<RevenuePeriod>("This month");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavigationOpen, setMobileNavigationOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [newTaskOpen, setNewTaskOpen] = useState(false);
  const [newTaskName, setNewTaskName] = useState("");
  const [newTaskDue, setNewTaskDue] = useState<TaskDue>("Today");
  const [newTaskPriority, setNewTaskPriority] = useState<TaskPriority>("Medium");
  const [clientQuery, setClientQuery] = useState("");
  const [expandedClient, setExpandedClient] = useState<string | null>(null);
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>("All");
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const [taskQuery, setTaskQuery] = useState("");
  const [taskFilter, setTaskFilter] = useState<TaskFilter>("All");
  const [workspaceQuery, setWorkspaceQuery] = useState("");
  const [insightsExpanded, setInsightsExpanded] = useState(false);

  const openTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks.filter((task) => task.completed);
  const dueTodayTasks = openTasks.filter((task) => task.due === "Today");
  const highPriorityOpenTasks = openTasks.filter((task) => task.priority === "High");
  const completionPercentage = tasks.length ? Math.round((completedTasks.length / tasks.length) * 100) : 0;
  const selectedRevenue = REVENUE_PERIODS[revenuePeriod];

  function navigate(nextView: DashboardView) {
    setView(nextView);
    setMobileNavigationOpen(false);
    setNotificationsOpen(false);
    document.getElementById("dashboard-workspace")?.scrollTo({ top: 0 });
  }

  function openProject(projectId: string) {
    setProjectFilter("All");
    setExpandedProject(projectId);
    navigate("Projects");
  }

  function openTaskList(filter: TaskFilter = "All", query = "") {
    setTaskFilter(filter);
    setTaskQuery(query);
    navigate("Tasks");
  }

  function toggleTask(taskId: string) {
    setTasks((current) =>
      current.map((task) => (task.id === taskId ? { ...task, completed: !task.completed } : task)),
    );
  }

  function submitTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = newTaskName.trim();
    if (!name) return;
    const task: DashboardTask = {
      id: `new-task-${nextTaskId.current++}`,
      name,
      projectId: null,
      due: newTaskDue,
      priority: newTaskPriority,
      completed: false,
    };
    setTasks((current) => [task, ...current]);
    setNewTaskName("");
    setNewTaskDue("Today");
    setNewTaskPriority("Medium");
    setNewTaskOpen(false);
  }

  function resetDemo() {
    nextTaskId.current = 1;
    setTasks(freshDashboardTasks());
    setAutomations(freshDashboardAutomations());
    setRevenuePeriod("This month");
    setSidebarCollapsed(false);
    setMobileNavigationOpen(false);
    setNotificationsOpen(false);
    setNewTaskOpen(false);
    setNewTaskName("");
    setNewTaskDue("Today");
    setNewTaskPriority("Medium");
    setClientQuery("");
    setExpandedClient(null);
    setProjectFilter("All");
    setExpandedProject(null);
    setTaskQuery("");
    setTaskFilter("All");
    setWorkspaceQuery("");
    setInsightsExpanded(false);
    setView("Overview");
  }

  const navigation = (
    <>
      <div className={styles.sidebarBrand}>
        <Layers3 aria-hidden="true" size={20} />
        <span>Workspace</span>
        <button type="button" className={styles.mobileClose} aria-label="Close navigation" onClick={() => setMobileNavigationOpen(false)}>
          <X aria-hidden="true" size={19} />
        </button>
      </div>
      <nav className={styles.sidebarNavigation} aria-label="Dashboard navigation">
        {NAVIGATION_GROUPS.map((group) => (
          <div className={styles.navigationGroup} key={group.label}>
            <p>{group.label}</p>
            {group.items.map(({ label, icon: Icon }) => (
              <button
                type="button"
                className={view === label ? styles.navigationActive : undefined}
                aria-current={view === label ? "page" : undefined}
                aria-label={sidebarCollapsed ? label : undefined}
                title={sidebarCollapsed ? label : undefined}
                onClick={() => navigate(label)}
                key={label}
              >
                <Icon aria-hidden="true" size={18} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        ))}
      </nav>
      <div className={styles.sidebarBottom}>
        <button
          type="button"
          className={view === "Settings" ? styles.navigationActive : undefined}
          aria-label={sidebarCollapsed ? "Settings" : undefined}
          title={sidebarCollapsed ? "Settings" : undefined}
          onClick={() => navigate("Settings")}
        >
          <Settings aria-hidden="true" size={18} />
          <span>Settings</span>
        </button>
        <div className={styles.workspaceIdentity} title={sidebarCollapsed ? "Demo workspace" : undefined}>
          <span aria-hidden="true">DW</span>
          <div><strong>Demo workspace</strong><small>Sample data</small></div>
        </div>
        <button
          type="button"
          className={styles.collapseButton}
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!sidebarCollapsed}
          onClick={() => setSidebarCollapsed((current) => !current)}
        >
          {sidebarCollapsed ? <ChevronRight aria-hidden="true" size={18} /> : <ChevronLeft aria-hidden="true" size={18} />}
          <span>{sidebarCollapsed ? "Expand" : "Collapse"}</span>
        </button>
      </div>
    </>
  );

  function renderOverview() {
    const upcomingTasks = openTasks.slice(0, 3);
    return (
      <>
        <SectionHeader
          title="Overview"
          description={DASHBOARD_DATE}
          action={
            <button type="button" className={styles.primaryButton} onClick={() => setNewTaskOpen(true)}>
              <Plus aria-hidden="true" size={16} />New task
            </button>
          }
        />

        {newTaskOpen ? (
          <form className={`${styles.panel} ${styles.newTaskForm}`} onSubmit={submitTask}>
            <div className={styles.fieldGrow}>
              <label htmlFor="new-task-name">Task name</label>
              <input id="new-task-name" value={newTaskName} placeholder="Enter a task name" autoFocus required onChange={(event) => setNewTaskName(event.target.value)} />
            </div>
            <div>
              <label htmlFor="new-task-due">Due date</label>
              <select id="new-task-due" value={newTaskDue} onChange={(event) => setNewTaskDue(event.target.value as TaskDue)}>
                {TASK_DATES.map((date) => <option key={date}>{date}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="new-task-priority">Priority</label>
              <select id="new-task-priority" value={newTaskPriority} onChange={(event) => setNewTaskPriority(event.target.value as TaskPriority)}>
                {TASK_PRIORITIES.map((priority) => <option key={priority}>{priority}</option>)}
              </select>
            </div>
            <div className={styles.formActions}>
              <button type="button" className={styles.secondaryButton} onClick={() => { setNewTaskOpen(false); setNewTaskName(""); }}>Cancel</button>
              <button type="submit" className={styles.primaryButton} disabled={!newTaskName.trim()}>Add task</button>
            </div>
          </form>
        ) : null}

        <section className={`${styles.panel} ${styles.kpiStrip}`} aria-label="Workspace summary">
          <button type="button" onClick={() => navigate("Analytics")}>
            <span className={styles.kpiIcon}><CircleDollarSign aria-hidden="true" size={18} /></span><span>Revenue</span>
            <strong>{formatCurrency(selectedRevenue.amount)}</strong><small>{selectedRevenue.support}</small>
          </button>
          <button type="button" onClick={() => navigate("Projects")}>
            <span className={styles.kpiIcon}><FolderKanban aria-hidden="true" size={18} /></span><span>Projects</span>
            <strong>{DASHBOARD_PROJECTS.length}</strong><small>1 at risk</small>
          </button>
          <button type="button" onClick={() => openTaskList("Open")}>
            <span className={styles.kpiIcon}><ClipboardList aria-hidden="true" size={18} /></span><span>Open tasks</span>
            <strong>{openTasks.length}</strong><small>{dueTodayTasks.length} due today</small>
          </button>
          <button type="button" onClick={() => navigate("Clients")}>
            <span className={styles.kpiIcon}><Users aria-hidden="true" size={18} /></span><span>Active clients</span>
            <strong>{DASHBOARD_CLIENTS.length}</strong><small>Current accounts</small>
          </button>
        </section>

        <div className={styles.overviewPrimaryGrid}>
          <section className={styles.panel}>
            <div className={styles.panelHeading}>
              <div><span className={styles.supportingLabel}>USD</span><h2>Revenue trend</h2></div>
              <FilterButtons label="Revenue period" values={["This month", "Last month"] as const} active={revenuePeriod} onChange={setRevenuePeriod} />
            </div>
            <RevenueChart points={selectedRevenue.points} period={revenuePeriod} />
          </section>
          <section className={styles.panel}>
            <div className={styles.panelHeadingCompact}><Flag aria-hidden="true" size={18} /><h2>Needs attention</h2></div>
            <div className={styles.attentionList}>
              <button type="button" onClick={() => openProject("website-refresh")}>
                <span className={`${styles.attentionDot} ${styles.redDot}`} aria-hidden="true" />
                <span><strong>1 project at risk</strong><small>Website Refresh</small></span><ChevronRight aria-hidden="true" size={17} />
              </button>
              <button type="button" onClick={() => openTaskList("Open")}>
                <span className={`${styles.attentionDot} ${styles.amberDot}`} aria-hidden="true" />
                <span><strong>{pluralize(dueTodayTasks.length, "task")} due today</strong><small>Review upcoming deadlines</small></span><ChevronRight aria-hidden="true" size={17} />
              </button>
            </div>
            <button type="button" className={styles.textLink} onClick={() => openTaskList("Open")}>View tasks <ArrowRight aria-hidden="true" size={15} /></button>
          </section>
        </div>

        <section className={`${styles.panel} ${styles.projectProgressPanel}`}>
          <div className={styles.panelHeading}>
            <h2>Project progress</h2>
            <button type="button" className={styles.textLink} onClick={() => navigate("Projects")}>View all <ArrowRight aria-hidden="true" size={15} /></button>
          </div>
          <div className={styles.projectTable} aria-label="Project progress">
            <div className={styles.projectTableHeader}><span>Project</span><span>Progress</span><span>Status</span></div>
            {DASHBOARD_PROJECTS.slice(0, 3).map((project) => (
              <button type="button" className={styles.projectTableRow} aria-label={`Open ${project.name} details`} onClick={() => openProject(project.id)} key={project.id}>
                <span><strong>{project.name}</strong><small>{project.client}</small></span>
                <span className={styles.tableProgress}><strong>{project.progress}%</strong><span className={styles.progressTrack}><span style={{ width: `${project.progress}%` }} /></span></span>
                <StatusLabel status={project.status} />
              </button>
            ))}
          </div>
        </section>

        <div className={styles.overviewSecondaryGrid}>
          <section className={styles.panel}>
            <div className={styles.panelHeading}><h2>Upcoming tasks</h2><button type="button" className={styles.textLink} onClick={() => openTaskList("Open")}>View all</button></div>
            {upcomingTasks.length ? (
              <div className={styles.compactTaskList}>
                {upcomingTasks.map((task) => (
                  <div className={styles.compactTask} key={task.id}>
                    <TaskCheckbox task={task} onToggle={toggleTask} />
                    <span><strong>{task.name}</strong><small>{taskProjectName(task)}</small></span>
                    <time className={task.due === "Today" ? styles.dueToday : undefined}>{task.due}</time>
                  </div>
                ))}
              </div>
            ) : <p className={styles.emptyState}>All tasks completed.</p>}
          </section>
          <section className={styles.panel}>
            <div className={styles.panelHeading}><h2>Recent activity</h2></div>
            <div className={styles.activityList}>
              {RECENT_ACTIVITY.map((item) => (
                <div key={item.id}>
                  <span className={styles.activityIcon}>{item.type === "project" ? <FolderKanban aria-hidden="true" size={16} /> : item.type === "task" ? <Check aria-hidden="true" size={16} /> : <Users aria-hidden="true" size={16} />}</span>
                  <span><strong>{item.text}</strong><small>{item.time}</small></span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className={`${styles.insightsStrip} ${insightsExpanded ? styles.insightsStripExpanded : ""}`}>
          <button type="button" aria-expanded={insightsExpanded} onClick={() => setInsightsExpanded((current) => !current)}>
            <Sparkles aria-hidden="true" size={19} /><span><strong>AI Insights</strong><small>A suggested focus for today.</small></span><ChevronDown aria-hidden="true" size={18} />
          </button>
          {insightsExpanded ? (
            <div className={styles.insightExpandedContent}>
              <p>Review the Website Refresh timeline and prioritize the {highPriorityOpenTasks.length} remaining high-priority tasks.</p>
              <button type="button" className={styles.textLink} onClick={() => navigate("AI Insights")}>Explore insights <ArrowRight aria-hidden="true" size={15} /></button>
            </div>
          ) : null}
        </section>
      </>
    );
  }

  function renderClients() {
    const normalizedQuery = clientQuery.trim().toLowerCase();
    const clients = DASHBOARD_CLIENTS.filter((client) => client.name.toLowerCase().includes(normalizedQuery));
    return (
      <>
        <SectionHeader title="Clients" description="Active accounts and their current work." />
        <div className={styles.listToolbar}>
          <label className={styles.searchField}><span className={styles.srOnly}>Search clients</span><Search aria-hidden="true" size={17} /><input value={clientQuery} placeholder="Search clients..." onChange={(event) => setClientQuery(event.target.value)} /></label>
        </div>
        <section className={`${styles.panel} ${styles.expandableList}`} aria-label="Client list">
          {clients.length ? clients.map((client) => {
            const project = projectById(client.projectId)!;
            const expanded = expandedClient === client.id;
            return (
              <article className={expanded ? styles.rowExpanded : undefined} key={client.id}>
                <button type="button" aria-expanded={expanded} onClick={() => setExpandedClient(expanded ? null : client.id)}>
                  <span className={styles.initials}>{client.initials}</span><span><strong>{client.name}</strong><small>Active client</small></span><ChevronDown aria-hidden="true" size={18} />
                </button>
                {expanded ? (
                  <div className={styles.expandedDetails}>
                    <dl><div><dt>Current project</dt><dd>{project.name}</dd></div><div><dt>Account lead</dt><dd>{project.lead}</dd></div></dl>
                    <button type="button" className={styles.textLink} onClick={() => openProject(project.id)}>View project <ArrowRight aria-hidden="true" size={15} /></button>
                  </div>
                ) : null}
              </article>
            );
          }) : <p className={styles.emptyState}>No matching clients.</p>}
        </section>
      </>
    );
  }

  function renderProjects() {
    const projects = DASHBOARD_PROJECTS.filter((project) => projectFilter === "All" || project.status === projectFilter);
    return (
      <>
        <SectionHeader title="Projects" description="Delivery status across current client work." />
        <div className={styles.listToolbar}><FilterButtons label="Filter projects" values={PROJECT_FILTERS} active={projectFilter} onChange={setProjectFilter} /></div>
        <section className={styles.projectList} aria-label="Projects">
          {projects.map((project) => {
            const expanded = expandedProject === project.id;
            const associatedTasks = tasks.filter((task) => task.projectId === project.id);
            return (
              <article className={`${styles.panel} ${styles.projectPanel} ${expanded ? styles.projectPanelExpanded : ""}`} key={project.id}>
                <button type="button" className={styles.projectPanelHeader} aria-expanded={expanded} onClick={() => setExpandedProject(expanded ? null : project.id)}>
                  <span><strong>{project.name}</strong><small>{project.client}</small></span><span><small>Due</small><strong>{project.due}</strong></span><StatusLabel status={project.status} />
                  <span className={styles.projectProgressSummary}><strong>{project.progress}%</strong><span className={styles.progressTrack}><span style={{ width: `${project.progress}%` }} /></span></span><ChevronDown aria-hidden="true" size={19} />
                </button>
                {expanded ? (
                  <div className={styles.projectExpandedContent}>
                    <p><span>Project lead</span><strong>{project.lead}</strong></p>
                    <div><h3>Associated tasks</h3>
                      {associatedTasks.length ? associatedTasks.map((task) => (
                        <label className={styles.projectTask} key={task.id}><TaskCheckbox task={task} onToggle={toggleTask} /><span className={task.completed ? styles.completedTask : undefined}>{task.name}</span><small>{task.completed ? "Done" : task.due}</small></label>
                      )) : <p className={styles.emptyState}>No tasks for this project.</p>}
                    </div>
                  </div>
                ) : null}
              </article>
            );
          })}
        </section>
      </>
    );
  }

  function renderTasks() {
    const normalizedQuery = taskQuery.trim().toLowerCase();
    const filteredTasks = tasks
      .filter((task) => taskFilter === "All" || (taskFilter === "Completed" ? task.completed : !task.completed))
      .filter((task) => !normalizedQuery || `${task.name} ${taskProjectName(task)} ${task.priority}`.toLowerCase().includes(normalizedQuery));
    return (
      <>
        <SectionHeader title="Tasks" description="Track, complete and reopen work across the workspace." />
        <div className={styles.listToolbar}>
          <label className={styles.searchField}><span className={styles.srOnly}>Search tasks</span><Search aria-hidden="true" size={17} /><input value={taskQuery} placeholder="Search tasks..." onChange={(event) => setTaskQuery(event.target.value)} /></label>
          <FilterButtons label="Filter tasks" values={TASK_FILTERS} active={taskFilter} onChange={setTaskFilter} />
        </div>
        <section className={`${styles.panel} ${styles.taskList}`} aria-label="Task list">
          {filteredTasks.length ? filteredTasks.map((task) => (
            <div className={styles.taskRow} key={task.id}><TaskCheckbox task={task} onToggle={toggleTask} /><span><strong className={task.completed ? styles.completedTask : undefined}>{task.name}</strong><small>{taskProjectName(task)} · {task.priority} priority</small></span><time className={!task.completed && task.due === "Today" ? styles.dueToday : undefined}>{task.completed ? "Done" : task.due}</time></div>
          )) : <p className={styles.emptyState}>No tasks match your current search and filter.</p>}
        </section>
      </>
    );
  }

  function renderAnalytics() {
    const maxRevenue = Math.max(...MONTHLY_REVENUE.map((item) => item.value));
    return (
      <>
        <SectionHeader title="Analytics" description="A concise view of revenue and task completion." />
        <div className={styles.analyticsGrid}>
          <section className={`${styles.panel} ${styles.monthlyChartPanel}`}>
            <div className={styles.panelHeading}><h2>Monthly revenue</h2><span className={styles.supportingLabel}>USD</span></div>
            <figure><div className={styles.barChart} role="img" aria-label={MONTHLY_REVENUE.map((item) => `${item.month} ${formatCurrency(item.value)}`).join(", ")}>
              {MONTHLY_REVENUE.map((item) => <div className={item.month === "Dec" ? styles.currentBar : undefined} key={item.month}><span className={styles.barValue}>{formatCurrency(item.value)}</span><span className={styles.barTrack}><span style={{ height: `${(item.value / maxRevenue) * 100}%` }} /></span><strong>{item.month}</strong></div>)}
            </div><figcaption className={styles.srOnly}>Six-month monthly revenue from July through December 2026.</figcaption></figure>
          </section>
          <section className={`${styles.panel} ${styles.completionPanel}`}><div className={styles.panelHeading}><h2>Task completion</h2><ClipboardList aria-hidden="true" size={18} /></div><strong>{completionPercentage}%</strong><span className={styles.analyticsProgress}><span style={{ width: `${completionPercentage}%` }} /></span><p>{completedTasks.length} of {tasks.length} tasks completed.</p></section>
        </div>
      </>
    );
  }

  function renderAutomations() {
    return (
      <>
        <SectionHeader title="Automations" description="Manage simulated productivity workflows." />
        <section className={`${styles.panel} ${styles.automationList}`}>
          {automations.map((automation) => (
            <div key={automation.id}><span><strong>{automation.name}</strong><small>{automation.description}</small></span><button type="button" role="switch" aria-checked={automation.enabled} aria-label={`${automation.name}: ${automation.enabled ? "enabled" : "disabled"}`} className={`${styles.switch} ${automation.enabled ? styles.switchOn : ""}`} onClick={() => setAutomations((current) => current.map((item) => item.id === automation.id ? { ...item, enabled: !item.enabled } : item))}><span aria-hidden="true" /></button></div>
          ))}
          <p className={styles.disclosure}>Simulated workflows. No external actions are triggered.</p>
        </section>
      </>
    );
  }

  function renderAIInsights() {
    return (
      <>
        <SectionHeader title="AI Insights" description="Deterministic guidance from the visible sample workspace." />
        <section className={`${styles.panel} ${styles.aiPanel}`}>
          <span className={styles.aiIcon}><Sparkles aria-hidden="true" size={20} /></span>
          <div><span className={styles.supportingLabel}>Operational priorities</span><h2>Focus attention where it can unblock delivery.</h2><p>There are {openTasks.length} open tasks, including {highPriorityOpenTasks.length} high-priority tasks. Website Refresh is currently at risk.</p><hr /><span className={styles.supportingLabel}>Suggested next step</span><p>Review the project timeline and address the nearest deadlines.</p><button type="button" className={styles.primaryButton} onClick={() => openTaskList("Open")}>Review tasks <ArrowRight aria-hidden="true" size={15} /></button></div>
          <p className={styles.disclosure}>Illustrative insights derived from the demo&apos;s sample data.</p>
        </section>
      </>
    );
  }

  function renderSearch() {
    const query = workspaceQuery.trim().toLowerCase();
    const clientResults = query ? DASHBOARD_CLIENTS.filter((client) => client.name.toLowerCase().includes(query)) : [];
    const projectResults = query ? DASHBOARD_PROJECTS.filter((project) => `${project.name} ${project.client}`.toLowerCase().includes(query)) : [];
    const taskResults = query ? tasks.filter((task) => `${task.name} ${taskProjectName(task)}`.toLowerCase().includes(query)) : [];
    const resultCount = clientResults.length + projectResults.length + taskResults.length;
    return (
      <>
        <SectionHeader title="Search workspace" description="Find clients, projects or tasks." />
        <label className={`${styles.searchField} ${styles.workspaceSearchField}`}><span className={styles.srOnly}>Search clients, projects or tasks</span><Search aria-hidden="true" size={18} /><input autoFocus value={workspaceQuery} placeholder="Search clients, projects or tasks..." onChange={(event) => setWorkspaceQuery(event.target.value)} /></label>
        {query && !resultCount ? <section className={`${styles.panel} ${styles.emptyState}`}>No results found.</section> : null}
        {!query ? <section className={`${styles.panel} ${styles.emptyState}`}>Enter a name or task to search the workspace.</section> : null}
        {resultCount ? (
          <section className={`${styles.panel} ${styles.searchResults}`} aria-label={`${resultCount} search results`}>
            {clientResults.map((client) => { const project = projectById(client.projectId)!; return <button type="button" onClick={() => openProject(project.id)} key={`client-${client.id}`}><Users aria-hidden="true" size={17} /><span><strong>{client.name}</strong><small>{project.name} · Client</small></span><ChevronRight aria-hidden="true" size={17} /></button>; })}
            {projectResults.map((project) => <button type="button" onClick={() => openProject(project.id)} key={`project-${project.id}`}><FolderKanban aria-hidden="true" size={17} /><span><strong>{project.name}</strong><small>{project.client} · Project</small></span><ChevronRight aria-hidden="true" size={17} /></button>)}
            {taskResults.map((task) => <button type="button" onClick={() => openTaskList("All", task.name)} key={`task-${task.id}`}><ClipboardList aria-hidden="true" size={17} /><span><strong>{task.name}</strong><small>{taskProjectName(task)} · Task</small></span><ChevronRight aria-hidden="true" size={17} /></button>)}
          </section>
        ) : null}
      </>
    );
  }

  function renderSettings() {
    return (
      <><SectionHeader title="Settings" description="Administrator · Sample workspace." /><section className={`${styles.panel} ${styles.settingsPanel}`}><span className={styles.settingsIcon}><Settings aria-hidden="true" size={20} /></span><div><h2>Reset this workspace</h2><p>Restore the original tasks, automation settings, revenue period and workspace filters.</p></div><button type="button" className={styles.dangerButton} onClick={resetDemo}><RotateCcw aria-hidden="true" size={16} />Reset demo data</button></section></>
    );
  }

  function renderView() {
    switch (view) {
      case "Clients": return renderClients();
      case "Projects": return renderProjects();
      case "Tasks": return renderTasks();
      case "Analytics": return renderAnalytics();
      case "Automations": return renderAutomations();
      case "AI Insights": return renderAIInsights();
      case "Search workspace": return renderSearch();
      case "Settings": return renderSettings();
      default: return renderOverview();
    }
  }

  return (
    <div className={styles.dashboardRoot}>
      <a className={styles.skipLink} href="#dashboard-workspace">Skip to dashboard content</a>
      <div className={styles.demoToolbar}>
        <div className={styles.toolbarInner}>
          <Link className={styles.backToWork} href={getSitePath("/work")}><ArrowLeft aria-hidden="true" size={14} /><span>Back to Work</span></Link>
          <Link className={styles.toolbarWordmark} href={getSitePath("/")}>ILBA<span>TECH</span></Link>
          <span className={styles.toolbarLabel}>Business Dashboard Demo</span>
        </div>
      </div>

      <div className={`${styles.dashboardShell} ${sidebarCollapsed ? styles.sidebarIsCollapsed : ""}`}>
        <aside className={`${styles.sidebar} ${mobileNavigationOpen ? styles.mobileSidebarOpen : ""}`} aria-label="Workspace sidebar">{navigation}</aside>
        {mobileNavigationOpen ? <button type="button" className={styles.mobileOverlay} aria-label="Close navigation" onClick={() => setMobileNavigationOpen(false)} /> : null}
        <div className={styles.workspaceShell}>
          <header className={styles.topbar}>
            <button type="button" className={styles.mobileMenu} aria-label="Open navigation" aria-expanded={mobileNavigationOpen} onClick={() => setMobileNavigationOpen(true)}><Menu aria-hidden="true" size={20} /></button>
            <p><span>Workspace</span><ChevronRight aria-hidden="true" size={14} /><strong>{view}</strong></p>
            <button type="button" className={styles.topSearch} onClick={() => navigate("Search workspace")}><Search aria-hidden="true" size={17} /><span>Search...</span></button>
            <div className={styles.notificationWrap}>
              <button type="button" className={styles.iconButton} aria-label={`Notifications${dueTodayTasks.length ? `, ${pluralize(dueTodayTasks.length, "deadline")}` : ""}`} aria-expanded={notificationsOpen} onClick={() => setNotificationsOpen((current) => !current)}><Bell aria-hidden="true" size={18} />{dueTodayTasks.length ? <span className={styles.notificationDot} aria-hidden="true" /> : null}</button>
              {notificationsOpen ? (
                <section className={styles.notificationPanel} aria-label="Notifications">
                  <div><h2>Notifications</h2><button type="button" aria-label="Close notifications" onClick={() => setNotificationsOpen(false)}><X aria-hidden="true" size={17} /></button></div>
                  {dueTodayTasks.length ? dueTodayTasks.map((task) => <button type="button" onClick={() => openTaskList("Open", task.name)} key={task.id}><span className={styles.redDot} aria-hidden="true" />{task.name} is due today.</button>) : <p>No immediate deadlines.</p>}
                </section>
              ) : null}
            </div>
            <button type="button" className={styles.avatarButton} aria-label="Open settings" onClick={() => navigate("Settings")}>AD</button>
          </header>
          <main id="dashboard-workspace" className={styles.workspace}>{renderView()}</main>
          <footer className={styles.workspaceFooter}>Sample workspace <span aria-hidden="true">|</span> Designed by ILBATECH</footer>
        </div>
      </div>
    </div>
  );
}
