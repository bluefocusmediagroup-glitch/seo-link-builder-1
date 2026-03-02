"use client";

import { useState } from "react";
import {
  Calendar,
  Clock,
  Play,
  Pause,
  Plus,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Zap,
  Link2,
  FileText,
  Globe,
  AlertTriangle,
} from "lucide-react";

const scheduledTasks = [
  { id: 1, name: "Social Bookmarks Blast", type: "backlinks", time: "09:00", days: ["Mon", "Wed", "Fri"], limit: 50, status: "active", nextRun: "Today 09:00" },
  { id: 2, name: "Blog Post Creation", type: "blog", time: "10:30", days: ["Tue", "Thu"], limit: 5, status: "active", nextRun: "Tomorrow 10:30" },
  { id: 3, name: "Forum Profile Links", type: "backlinks", time: "14:00", days: ["Mon", "Tue", "Wed", "Thu", "Fri"], limit: 20, status: "paused", nextRun: "Paused" },
  { id: 4, name: "Directory Submissions", type: "backlinks", time: "16:00", days: ["Mon", "Thu"], limit: 30, status: "active", nextRun: "Thu 16:00" },
  { id: 5, name: "Web 2.0 Posts", type: "blog", time: "11:00", days: ["Wed", "Sat"], limit: 10, status: "active", nextRun: "Wed 11:00" },
];

const calendarDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const calendarDates = Array.from({ length: 35 }, (_, i) => {
  const d = i - 6;
  return d > 0 && d <= 31 ? d : null;
});

const taskTypeIcon = (type: string) => {
  if (type === "blog") return <FileText size={13} color="var(--purple)" />;
  if (type === "email") return <Globe size={13} color="var(--success)" />;
  return <Link2 size={13} color="var(--accent)" />;
};

const taskTypeBadge = (type: string) => {
  if (type === "blog") return <span className="badge badge-purple">Blog</span>;
  if (type === "email") return <span className="badge badge-success">Email</span>;
  return <span className="badge badge-blue">Backlinks</span>;
};

const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function SchedulerPage() {
  const [showNew, setShowNew] = useState(false);
  const [currentMonth] = useState("March 2026");
  const [newTask, setNewTask] = useState({
    name: "",
    type: "backlinks",
    time: "09:00",
    days: ["Mon", "Wed", "Fri"],
    limit: 50,
    drip: true,
  });

  const toggleDay = (day: string) => {
    setNewTask({
      ...newTask,
      days: newTask.days.includes(day)
        ? newTask.days.filter((d) => d !== day)
        : [...newTask.days, day],
    });
  };

  const activeTasks = scheduledTasks.filter((t) => t.status === "active").length;
  const totalDailyLinks = scheduledTasks.filter((t) => t.status === "active").reduce((sum, t) => sum + t.limit, 0);

  return (
    <div style={{ padding: "24px", maxWidth: "1200px" }} className="animate-fade-in">
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
        <div>
          <h1 style={{ fontSize: "22px", fontWeight: "700", color: "var(--text-primary)", margin: 0 }}>
            Scheduler
          </h1>
          <p style={{ fontSize: "14px", color: "var(--text-muted)", margin: "4px 0 0" }}>
            Automate and schedule your SEO tasks
          </p>
        </div>
        <button className="btn-primary" onClick={() => setShowNew(!showNew)}>
          <Plus size={14} />
          New Schedule
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "14px", marginBottom: "20px" }}>
        {[
          { label: "Active Schedules", value: activeTasks, color: "var(--success)", icon: Play },
          { label: "Daily Link Limit", value: totalDailyLinks, color: "var(--accent)", icon: Link2 },
          { label: "Tasks Today", value: 3, color: "var(--purple)", icon: Calendar },
          { label: "Next Run", value: "09:00", color: "var(--warning)", icon: Clock },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "10px",
              padding: "14px 16px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}>
              <Icon size={20} color={s.color} />
              <div>
                <p style={{ margin: 0, fontSize: "22px", fontWeight: "700", color: "var(--text-primary)" }}>{s.value}</p>
                <p style={{ margin: 0, fontSize: "12px", color: "var(--text-muted)" }}>{s.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Rate Limit Warning */}
      <div style={{
        padding: "12px 16px",
        background: "rgba(245,158,11,0.08)",
        border: "1px solid rgba(245,158,11,0.25)",
        borderRadius: "10px",
        marginBottom: "20px",
        display: "flex",
        alignItems: "center",
        gap: "10px",
      }}>
        <AlertTriangle size={16} color="var(--warning)" />
        <div>
          <span style={{ fontSize: "13px", color: "var(--warning)", fontWeight: "500" }}>Rate Limit Advisory: </span>
          <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>
            You have {totalDailyLinks} daily links scheduled. Recommended max is 100/day for safe link velocity. Consider enabling drip-feed mode.
          </span>
        </div>
        <button className="btn-secondary" style={{ marginLeft: "auto", padding: "5px 12px", fontSize: "12px", flexShrink: 0 }}>
          Enable Drip-Feed
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "20px" }}>
        {/* Left: Tasks */}
        <div>
          {/* New Task Form */}
          {showNew && (
            <div className="card" style={{ marginBottom: "16px", borderColor: "rgba(59,130,246,0.4)" }}>
              <h3 style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "var(--text-primary)" }}>
                New Scheduled Task
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  <div>
                    <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "5px" }}>Task Name</label>
                    <input className="input" placeholder="e.g. Daily Bookmarks" value={newTask.name} onChange={(e) => setNewTask({ ...newTask, name: e.target.value })} />
                  </div>
                  <div>
                    <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "5px" }}>Task Type</label>
                    <select className="input" value={newTask.type} onChange={(e) => setNewTask({ ...newTask, type: e.target.value })}>
                      <option value="backlinks">Backlink Posting</option>
                      <option value="blog">Blog Post</option>
                      <option value="email">Email Creation</option>
                      <option value="scrape">Site Scraping</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  <div>
                    <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "5px" }}>Run Time</label>
                    <input className="input" type="time" value={newTask.time} onChange={(e) => setNewTask({ ...newTask, time: e.target.value })} />
                  </div>
                  <div>
                    <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "5px" }}>Daily Limit</label>
                    <input className="input" type="number" value={newTask.limit} onChange={(e) => setNewTask({ ...newTask, limit: parseInt(e.target.value) })} />
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "8px" }}>Run Days</label>
                  <div style={{ display: "flex", gap: "6px" }}>
                    {daysOfWeek.map((day) => (
                      <button
                        key={day}
                        onClick={() => toggleDay(day)}
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "8px",
                          border: `1px solid ${newTask.days.includes(day) ? "var(--accent)" : "var(--border)"}`,
                          background: newTask.days.includes(day) ? "rgba(59,130,246,0.2)" : "transparent",
                          color: newTask.days.includes(day) ? "var(--accent)" : "var(--text-muted)",
                          fontSize: "11px",
                          fontWeight: "600",
                          cursor: "pointer",
                          transition: "all 0.2s",
                        }}
                      >
                        {day.slice(0, 1)}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <label className="toggle">
                    <input type="checkbox" checked={newTask.drip} onChange={(e) => setNewTask({ ...newTask, drip: e.target.checked })} />
                    <span className="toggle-slider" />
                  </label>
                  <div>
                    <span style={{ fontSize: "13px", color: "var(--text-primary)" }}>Drip-Feed Mode</span>
                    <p style={{ margin: 0, fontSize: "11px", color: "var(--text-muted)" }}>Spread links evenly throughout the day</p>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "10px" }}>
                  <button className="btn-primary">
                    <Zap size={13} />
                    Save Schedule
                  </button>
                  <button className="btn-secondary" onClick={() => setShowNew(false)}>Cancel</button>
                </div>
              </div>
            </div>
          )}

          {/* Task List */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {scheduledTasks.map((task) => (
              <div key={task.id} className="card" style={{ padding: "14px 18px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "8px",
                    background: task.status === "active" ? "rgba(59,130,246,0.1)" : "rgba(42,51,80,0.5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    {taskTypeIcon(task.type)}
                  </div>

                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                      <span style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-primary)" }}>{task.name}</span>
                      {taskTypeBadge(task.type)}
                      <span className={`badge ${task.status === "active" ? "badge-success" : "badge-warning"}`}>
                        {task.status}
                      </span>
                    </div>
                    <div style={{ display: "flex", gap: "16px" }}>
                      <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                        <Clock size={10} style={{ display: "inline", marginRight: "3px" }} />
                        {task.time}
                      </span>
                      <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                        Limit: {task.limit}/day
                      </span>
                      <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                        Next: {task.nextRun}
                      </span>
                    </div>
                  </div>

                  {/* Day pills */}
                  <div style={{ display: "flex", gap: "4px" }}>
                    {daysOfWeek.map((day) => (
                      <div
                        key={day}
                        style={{
                          width: "26px",
                          height: "26px",
                          borderRadius: "6px",
                          background: task.days.includes(day) ? "rgba(59,130,246,0.2)" : "transparent",
                          border: `1px solid ${task.days.includes(day) ? "var(--accent)" : "var(--border)"}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "10px",
                          color: task.days.includes(day) ? "var(--accent)" : "var(--text-muted)",
                          fontWeight: "600",
                        }}
                      >
                        {day.slice(0, 1)}
                      </div>
                    ))}
                  </div>

                  <div style={{ display: "flex", gap: "6px" }}>
                    {task.status === "active" ? (
                      <button className="btn-secondary" style={{ padding: "6px 10px" }}>
                        <Pause size={13} />
                      </button>
                    ) : (
                      <button className="btn-primary" style={{ padding: "6px 10px" }}>
                        <Play size={13} />
                      </button>
                    )}
                    <button className="btn-danger" style={{ padding: "6px 10px" }}>
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Mini Calendar */}
        <div className="card" style={{ height: "fit-content" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
            <h3 style={{ margin: 0, fontSize: "14px", fontWeight: "600", color: "var(--text-primary)" }}>
              {currentMonth}
            </h3>
            <div style={{ display: "flex", gap: "4px" }}>
              <button style={{ background: "transparent", border: "1px solid var(--border)", borderRadius: "6px", padding: "4px 6px", cursor: "pointer", color: "var(--text-muted)" }}>
                <ChevronLeft size={13} />
              </button>
              <button style={{ background: "transparent", border: "1px solid var(--border)", borderRadius: "6px", padding: "4px 6px", cursor: "pointer", color: "var(--text-muted)" }}>
                <ChevronRight size={13} />
              </button>
            </div>
          </div>

          {/* Day headers */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "2px", marginBottom: "4px" }}>
            {calendarDays.map((d) => (
              <div key={d} style={{ textAlign: "center", fontSize: "10px", color: "var(--text-muted)", fontWeight: "600", padding: "4px 0" }}>
                {d}
              </div>
            ))}
          </div>

          {/* Calendar grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "2px" }}>
            {calendarDates.map((date, i) => {
              const hasTask = date && [2, 5, 7, 9, 12, 14, 16, 19, 21, 23, 26, 28].includes(date);
              const isToday = date === 2;
              return (
                <div
                  key={i}
                  style={{
                    height: "32px",
                    borderRadius: "6px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "12px",
                    cursor: date ? "pointer" : "default",
                    background: isToday ? "var(--accent)" : hasTask ? "rgba(59,130,246,0.1)" : "transparent",
                    color: isToday ? "white" : date ? "var(--text-secondary)" : "transparent",
                    border: hasTask && !isToday ? "1px solid rgba(59,130,246,0.3)" : "1px solid transparent",
                    fontWeight: isToday ? "700" : "400",
                    transition: "all 0.15s",
                    position: "relative",
                  }}
                >
                  {date}
                  {hasTask && !isToday && (
                    <div style={{
                      position: "absolute",
                      bottom: "3px",
                      width: "4px",
                      height: "4px",
                      borderRadius: "50%",
                      background: "var(--accent)",
                    }} />
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: "16px", padding: "10px", background: "var(--bg-secondary)", borderRadius: "8px" }}>
            <div style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "6px" }}>Today&apos;s Tasks</div>
            {scheduledTasks.filter((t) => t.status === "active").slice(0, 3).map((t) => (
              <div key={t.id} style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>
                <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--accent)", flexShrink: 0 }} />
                <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{t.name}</span>
                <span style={{ fontSize: "11px", color: "var(--text-muted)", marginLeft: "auto" }}>{t.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
