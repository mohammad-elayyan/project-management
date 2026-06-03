"use client";
import React from "react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import CustomToolbar from "@/components/CustomToolbar";
import { useGetUsersQuery } from "@/state/api";
import { dataGridClassNames, dataGridStyles } from "@/lib/utils";
import Image from "next/image";
import Header from "@/components/Header";
import { useAppSelector } from "../redux";

const Users = () => {
  const isDarkMode = useAppSelector((state) => state.global.isDarkMode);
  const { data: users, isLoading, error } = useGetUsersQuery();
  const columns: GridColDef[] = [
    { field: "userId", headerName: "ID", width: 100 },
    { field: "username", headerName: "Username", width: 150 },
    {
      field: "profilePictureUrl",
      headerName: "Profile Picture",
      width: 100,
      renderCell: (params) => (
        <div className="flex h-full w-full items-center justify-center">
          <div className="size-11">
            <Image
              src={`/${params.value}`}
              alt="Profile Picture"
              width={100}
              height={50}
              className="h-full rounded-full object-cover"
            />
          </div>
        </div>
      ),
    },
    { field: "teamId", headerName: "Team ID", width: 100 },
  ];
  return (
    <div className="p-8">
      <Header name="Users" />
      <div className="h-[540px] w-full px-4 pb-8 xl:px-6">
        <DataGrid
          getRowId={(row) => row.userId}
          rows={users || []}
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

export default Users;
