export const dataGridClassNames =
  "border border-gray-200 bg-white shadow dark:border-stroke-dark dark:bg-dark-secondary dark:text-gray-200 overflow-auto";
export const dataGridStyles = (isDarkMode: boolean) => {
  return {
    "& .MuiDataGrid-columnHeaders": {
      color: isDarkMode ? "#e5e7eb" : "",
      '& [role="row"] > *': {
        backgroundColor: isDarkMode ? "#1d1f21" : "white",
        borderColor: isDarkMode ? "#2d3133" : "",
      },
    },
    "& .MuiIconbutton-root": {
      color: isDarkMode ? "#a3a3a3" : "",
    },
    "& .MuiTablePagination-root": {
      color: isDarkMode ? "#a3a3a3" : "",
    },
    "& .MuiTablePagination-selectIcon": {
      color: isDarkMode ? "#a3a3a3" : "",
    },
    // Header checkbox normal
    "& .MuiDataGrid-columnHeaderCheckbox .MuiCheckbox-root": {
      color: "#a3a3a3",
    },
    // Header checkbox checked
    "& .MuiDataGrid-columnHeaderCheckbox .Mui-checked": {
      color: "#1976d2",
    },
    // Header checkbox indeterminate
    "& .MuiDataGrid-columnHeaderCheckbox .MuiCheckbox-indeterminate": {
      color: "#1976d2",
    },

    // Row checkboxes
    "& .MuiDataGrid-cellCheckbox .MuiCheckbox-root": {
      color: "#a3a3a3",
    },

    "& .MuiDataGrid-cellCheckbox .Mui-checked": {
      color: "#1976d2",
    },
    "& .MuiDataGrid-cell": {
      border: "none",
    },
    "& .MuiDataGrid-row:hover": {
      backgroundColor: isDarkMode && "color-mix(in srgb,#fff 1%, #1976d2 4%)",
    },
    "& .MuiDataGrid-row.Mui-selected:hover": {
      backgroundColor: isDarkMode && "color-mix(in srgb,#fff 2.5%, #1976d2 9%)",
    },
    "& .MuiDataGrid-row.Mui-selected": {
      backgroundColor: isDarkMode && "color-mix(in srgb,#fff 2%, #1976d2 8%)",
    },
    "& .MuiDataGrid-row": {
      borderBottom: `1px solid ${isDarkMode ? "#2d3135" : "#e5e7eb"}`,
    },
    "& .MuiDataGrid-withBorderColor": {
      borderColor: isDarkMode ? "#2d3135" : "#e5e7eb",
    },
    "& .MuiDataGrid-toolbar": {
      borderColor: isDarkMode ? "#2d3135" : "#e5e7eb",
    },
    "& .MuiDataGrid-overlay": {
      backgroundColor: isDarkMode ? "#1d1f21" : "",
    },
  };
};
