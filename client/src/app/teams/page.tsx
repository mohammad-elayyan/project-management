"use client";
import React from "react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import CustomToolbar from "@/components/CustomToolbar";
import { useGetTeamsQuery } from "@/state/api";
import { dataGridClassNames, dataGridStyles } from "@/lib/utils";
import Header from "@/components/Header";
import { useAppSelector } from "../redux";

const Teams = () => {
  const isDarkMode = useAppSelector((state) => state.global.isDarkMode);
  const { data: teams, isLoading, error } = useGetTeamsQuery();
  const columns: GridColDef[] = [
    { field: "id", headerName: "Team ID", width: 100 },
    { field: "teamName", headerName: "Team Name", width: 200 },
    { field: "productOwnerUsername", headerName: "Product Owner", width: 200 },
    {
      field: "projectManagerUsername",
      headerName: "Project Manager",
      width: 200,
    },
  ];
  return (
    <div className="p-8">
      <Header name="Teams" />
      <div className="h-[540px] w-full px-4 pb-8 xl:px-6">
        <DataGrid
          rows={teams || []}
          columns={columns}
          checkboxSelection
          className={dataGridClassNames}
          sx={dataGridStyles(isDarkMode)}
          pagination
          slots={{
            toolbar: CustomToolbar,
          }}
          showToolbar
        />
      </div>
    </div>
  );
};

export default Teams;
