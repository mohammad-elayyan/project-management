"use client";
import {
  Priority,
  Status,
  useGetProjectsQuery,
  useGetTasksQuery,
} from "@/state/api";
import React from "react";
import { useAppSelector } from "../redux";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import Header from "@/components/Header";
import {
  Bar,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  BarChart,
  Sector,
  Label,
} from "recharts";
import { RechartsDevtools } from "@recharts/devtools";
import { dataGridClassNames, dataGridStyles } from "@/lib/utils";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

const renderLegend = ({ payload }: any) => (
  <ul className="flex items-center justify-center gap-4">
    {payload.map((entry: any) => {
      return (
        <li key={entry.value} className="flex items-center dark:text-white">
          <span
            className={`mr-2 size-3.5`}
            style={{ backgroundColor: entry.payload.color }}
          />
          {entry.value}
        </li>
      );
    })}
  </ul>
);

const HomePage = () => {
  const {
    data: tasks,
    isLoading: tasksLoading,
    error: tasksError,
  } = useGetTasksQuery({ projectId: 1 });

  const { data: projects, isLoading: projectsLoading } = useGetProjectsQuery();

  const isDarkMode = useAppSelector((state) => state.global.isDarkMode);

  if (tasksLoading || projectsLoading) return <div>Loading...</div>;
  if (tasksError || !tasks || !projects) return <div>Error loading data</div>;

  const priorityCount = tasks.reduce((acc: Record<string, number>, task) => {
    const { priority } = task;
    if (priority)
      acc[priority as Priority] = (acc[priority as Priority] || 0) + 1;
    return acc;
  }, {});

  const taskDistripution = Object.keys(priorityCount).map((key) => ({
    name: key,
    count: priorityCount[key],
  }));

  const statusCount = projects.reduce(
    (acc: Record<string, number>, project) => {
      const status = project.endDate ? "Completed" : "Active";
      acc[status as Status] = (acc[status as Status] || 0) + 1;
      return acc;
    },
    {},
  );
  const projectStatus = Object.keys(statusCount).map((key) => ({
    name: key,
    count: statusCount[key],
    color: key === "Active" ? COLORS[0] : COLORS[1],
  }));

  const taskColumns: GridColDef[] = [
    { field: "title", headerName: "Title", width: 200 },
    { field: "status", headerName: "Status", width: 150 },
    { field: "priority", headerName: "Priority", width: 150 },
    { field: "dueDate", headerName: "Due Date", width: 150 },
  ];

  const chartColors = isDarkMode
    ? {
        bar: "#8884d8",
        barGrid: "#303030",
        pieFill: "#4A90E2",
        text: "#FFFFFF",
      }
    : {
        bar: "#8884d8",
        barGrid: "#E0E0E0",
        pieFill: "#82ca9d",
        text: "#000000",
      };

  const legendPayload = projectStatus.map((item, index) => ({
    value: item.name,
    type: "circle",
    color: COLORS[index % COLORS.length],
  }));

  return (
    <div className="container h-full w-full bg-gray-100 bg-transparent p-8">
      <Header name="Project Management Dashboard" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-lg bg-white p-4 shadow dark:bg-dark-secondary">
          <h3 className="mb-4 text-lg font-semibold dark:text-white">
            Task Priority Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={taskDistripution} responsive>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke={chartColors.barGrid}
              />
              <XAxis dataKey="name" stroke={chartColors.text} />
              <YAxis stroke={chartColors.text} />
              <Tooltip
                contentStyle={{
                  width: "min-content",
                  height: "min-content",
                }}
              />
              <Legend />
              <Bar dataKey="count" fill={chartColors.bar} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-lg bg-white p-4 shadow dark:bg-dark-secondary">
          <h3 className="mb-4 text-lg font-semibold dark:text-white">
            Task Priority Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                className="dark:text-white"
                dataKey="count"
                data={projectStatus}
                fill={isDarkMode ? "#FFFFFF" : "#000000"}
                label={(entry: any) => `${entry.name} (${entry.count})`}
                labelLine={false}
                shape={(props: any) => {
                  return <Sector {...props} fill={props.payload.color} />;
                }}
              />

              <Tooltip />
              <Legend content={renderLegend} />
              <RechartsDevtools />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-lg bg-white p-4 shadow dark:bg-dark-secondary md:col-span-2">
          <h3 className="mb-4 text-lg font-semibold dark:text-white">
            Task Priority Distribution
          </h3>
          <div className="h-[400px] w-full">
            <DataGrid
              rows={tasks || []}
              columns={taskColumns}
              checkboxSelection
              loading={tasksLoading}
              getRowClassName={() => "data-grid-row"}
              getCellClassName={() => "data-grid-cell"}
              className={dataGridClassNames}
              sx={dataGridStyles(isDarkMode)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
