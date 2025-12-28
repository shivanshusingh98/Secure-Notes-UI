import React, { useEffect, useState } from "react";
import api from "../../services/api.js";
import { DataGrid } from "@mui/x-data-grid";
import toast from "react-hot-toast";
import { Blocks } from "react-loader-spinner";
import Errors from "../Errors.js";
import moment from "moment";
import { Link } from "react-router-dom";
import { MdOutlineEmail, MdDateRange } from "react-icons/md";

export const userListsColumns = [
  {
    field: "username",
    headerName: "UserName",
    minWidth: 200,
    headerAlign: "center",
    disableColumnMenu: true,
    align: "center",
    headerClassName: "text-gray-700 font-semibold",
    cellClassName: "text-gray-800 font-medium",
  },
  {
    field: "email",
    headerName: "Email",
    width: 260,
    headerAlign: "center",
    align: "center",
    disableColumnMenu: true,
    headerClassName: "text-gray-700 font-semibold",
    cellClassName: "text-gray-800 font-medium",
    renderCell: (params) => (
      <div className="flex items-center justify-center gap-2">
        <MdOutlineEmail className="text-gray-700 text-lg" />
        <span>{params?.row?.email}</span>
      </div>
    ),
  },
  {
    field: "created",
    headerName: "Created At",
    width: 220,
    headerAlign: "center",
    align: "center",
    disableColumnMenu: true,
    headerClassName: "text-gray-700 font-semibold",
    cellClassName: "text-gray-800 font-medium",
    renderCell: (params) => (
      <div className="flex items-center justify-center gap-2">
        <MdDateRange className="text-gray-700 text-lg" />
        <span>{params?.row?.created}</span>
      </div>
    ),
  },
  {
    field: "status",
    headerName: "Status",
    width: 150,
    headerAlign: "center",
    align: "center",
    disableColumnMenu: true,
    headerClassName: "text-gray-700 font-semibold",
    cellClassName: "text-gray-800 font-medium",
  },
  {
    field: "action",
    headerName: "Action",
    width: 150,
    headerAlign: "center",
    align: "center",
    sortable: false,
    headerClassName: "text-gray-700 font-semibold",
    cellClassName: "text-gray-800 font-medium",
    renderCell: (params) => (
      <Link to={`/admin/users/${params.id}`}>
        <button className="bg-btnColor hover:bg-green-600 text-white px-4 py-1 rounded-md transition-colors duration-200 pb-4">
          View
        </button>
      </Link>
    ),
  },
];

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const response = await api.get("/admin/getusers");
        setUsers(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        setError(err?.response?.data?.message);
        toast.error("Error fetching users");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const rows = users.map((item) => ({
    id: item.userId,
    username: item.userName,
    email: item.email,
    created: moment(item.createdDate).format("MMMM DD, YYYY, hh:mm A"),
    status: item.enabled ? "Active" : "Inactive",
  }));

  if (error) return <Errors message={error} />;

  return (
    <div className="min-h-[calc(100vh-74px)] bg-landingBgColor py-10">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-white text-center mb-10 uppercase">
          All Users
        </h1>

        <div className="bg-white shadow-xl rounded-2xl p-6 m-4 h-200">
          {loading ? (
            <div className="flex flex-col justify-center items-center h-150 p-6">
              <Blocks
                height="80"
                width="80"
                color="#4fa94d"
                ariaLabel="blocks-loading"
                visible={true}
              />
              <span className="mt-3 text-gray-700 font-medium">
                Loading users...
              </span>
            </div>
          ) : (
            <DataGrid
              className="w-full"
              rows={rows}
              columns={userListsColumns}
              initialState={{
                pagination: { paginationModel: { pageSize: 6 } },
              }}
              pageSizeOptions={[6]}
              disableRowSelectionOnClick
              autoHeight
              sx={{
                border: "none",
                "& .MuiDataGrid-columnHeaders": {
                  backgroundColor: "#f3f4f6",
                  fontWeight: "600",
                  fontSize: "16px",
                },
                "& .MuiDataGrid-cell": {
                  borderBottom: "1px solid #e5e7eb",
                  fontSize: "14px",
                  paddingY: "8px",
                },
                "& .MuiDataGrid-footerContainer": {
                  borderTop: "1px solid #e5e7eb",
                },
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default UserList;
