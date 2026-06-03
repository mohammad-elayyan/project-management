import { useAppSelector } from "@/app/redux";
import Header from "@/components/Header";
import ModalNewTask from "@/components/ModalNewTask";
import TaskCard from "@/components/TaskCard";
import { dataGridClassNames, dataGridStyles } from "@/lib/utils";
import { Priority, Task, useGetTasksByUserQuery } from "@/state/api";
import { DataGrid } from "@mui/x-data-grid";
import React, { useState } from "react";

type Props = {
  priority: Priority;
};

const columns: GridColDef[] = [
  { field: "title", headerName: "Title", width: 100 },
  { field: "description", headerName: "Description", width: 200 },
  {
    field: "status",
    headerName: "Status",
    width: 130,
    renderCell: (params) => (
      <span className="inline-flex rounded-full bg-green-100 px-2 py-1 text-xs font-semibold leading-5 text-green-800">
        {params.value}
      </span>
    ),
  },
  { field: "priority", headerName: "Priority", width: 75 },
  { field: "tags", headerName: "Tags", width: 130 },
  { field: "startDate", headerName: "Start Date", width: 130 },
  { field: "dueDate", headerName: "Due Date", width: 130 },
  {
    field: "author",
    headerName: "Author",
    width: 150,
    renderCell: (params) => params.value?.username || "Unknown",
  },
  {
    field: "assignee",
    headerName: "Assignee",
    width: 150,
    renderCell: (params) => params.value?.username || "Unassigned",
  },
];

const ReusablePriorityPage = ({ priority }: Props) => {
  const [view, setView] = useState("list");
  const [isModalNewTaskOpen, setIsModalNewTaskOpen] = useState(false);
  const userId = 2;
  const {
    data: tasks,
    isLoading,
    error: tasksError,
  } = useGetTasksByUserQuery(userId || 0, {
    skip: userId === null,
  });

  const isDarkMode = useAppSelector((state) => state.global.isDarkMode);
  const filteredTasks = tasks?.filter(
    (task: Task) => task.priority?.toLowerCase() === priority,
  );

  if (tasksError || !tasks) return <div>Error loading tasks</div>;

  return (
    <div className="m-5 p-4">
      <ModalNewTask
        isOpen={isModalNewTaskOpen}
        onClose={() => setIsModalNewTaskOpen(false)}
      />
      <Header
        name="Priority Page"
        buttonComponent={
          <button
            className="flex items-center rounded bg-blue-primary px-3 py-2 text-white hover:bg-blue-600"
            onClick={() => setIsModalNewTaskOpen(true)}
          >
            Add Task
          </button>
        }
      />

      <div className="mb-4 flex justify-start">
        <button
          className={`mr-2 rounded px-4 py-2 ${
            view === "list"
              ? "bg-gray-300"
              : "bg-white dark:bg-gray-800 dark:text-white"
          }`}
          onClick={() => setView("list")}
        >
          List
        </button>
        <button
          className={`mr-2 rounded px-4 py-2 ${
            view === "table"
              ? "bg-gray-300"
              : "bg-white dark:bg-gray-800 dark:text-white"
          }`}
          onClick={() => setView("table")}
        >
          Table
        </button>
      </div>
      {isLoading ? (
        <div>Loading tasks...</div>
      ) : view === "list" ? (
        <div className="grid grid-cols-1 gap-4">
          {filteredTasks?.length ? (
            filteredTasks.map((task: Task) => (
              <TaskCard key={task.id} task={task} />
            ))
          ) : (
            <div className="m-5 rounded bg-white p-4 text-center shadow dark:bg-dark-secondary dark:text-white">
              No {priority} priority tasks available.
            </div>
          )}
        </div>
      ) : (
        <div className="w-full">
          <DataGrid
            rows={filteredTasks}
            columns={columns}
            checkboxSelection
            className={dataGridClassNames}
            sx={dataGridStyles(isDarkMode)}
            getRowId={(row) => row.id}
          />
        </div>
      )}
    </div>
  );
};

export default ReusablePriorityPage;
