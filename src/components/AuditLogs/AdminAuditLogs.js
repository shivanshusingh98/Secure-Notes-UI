import React, { useEffect, useState } from "react";
import api from "../../services/api";
import { Link } from "react-router-dom";
import { DataGrid } from "@mui/x-data-grid";
import { Blocks } from "react-loader-spinner";
import toast from "react-hot-toast";
import { auditLogsTruncateTexts } from "../../utils/truncateText.js";
import Errors from "../Errors.js";
import moment from "moment";
import { MdDateRange } from "react-icons/md";

// Columns for Material UI DataGrid
export const auditLogcolumns = [
  {
    field: "actions",
    headerName: "Action",
    width: 160,
    headerAlign: "center",
    disableColumnMenu: true,
    align: "center",
    editable: false,
    headerClassName: "text-black font-semibold border-b border-gray-300",
    cellClassName: "text-slate-700 font-normal border-b border-gray-200",
  },
  {
    field: "username",
    headerName: "UserName",
    width: 180,
    editable: false,
    disableColumnMenu: true,
    headerAlign: "center",
    align: "center",
    headerClassName: "text-black font-semibold border-b border-gray-300",
    cellClassName: "text-slate-700 font-normal border-b border-gray-200",
  },
  {
    field: "timestamp",
    headerName: "TimeStamp",
    width: 220,
    editable: false,
    disableColumnMenu: true,
    headerAlign: "center",
    align: "center",
    headerClassName: "text-black font-semibold border-b border-gray-300",
    cellClassName: "text-slate-700 font-normal border-b border-gray-200",
    renderCell: (params) => (
      <div className="flex items-center justify-center gap-1">
        <MdDateRange className="text-slate-700 text-lg" />
        <span>{params?.row?.timestamp}</span>
      </div>
    ),
  },
  {
    field: "noteid",
    headerName: "NoteId",
    width: 150,
    editable: false,
    disableColumnMenu: true,
    headerAlign: "center",
    align: "center",
    headerClassName: "text-black font-semibold border-b border-gray-300",
    cellClassName: "text-slate-700 font-normal border-b border-gray-200",
  },
  {
    field: "note",
    headerName: "Note Content",
    width: 250,
    editable: false,
    headerAlign: "center",
    disableColumnMenu: true,
    align: "center",
    headerClassName: "text-black font-semibold border-b border-gray-300",
    cellClassName: "text-slate-700 font-normal border-b border-gray-200",
    renderCell: (params) => {
      const content = JSON.parse(params?.value)?.content;
      const truncated = auditLogsTruncateTexts(content);
      return <p className="text-slate-700 text-center">{truncated}</p>;
    },
  },
  {
    field: "action",
    headerName: "View",
    width: 150,
    editable: false,
    headerAlign: "center",
    align: "center",
    headerClassName: "text-black font-semibold border-b border-gray-300",
    cellClassName: "text-slate-700 font-normal border-b border-gray-200",
    sortable: false,
    renderCell: (params) => (
      <Link to={`/admin/audit-logs/${params.row.noteId}`}>
        <button className="bg-btnColor hover:bg-btnColor/90 transition-colors duration-200 text-white px-4 py-1 rounded-md">
          View
        </button>
      </Link>
    ),
  },
];

const AdminAuditLogs = () => {
  const [auditLogs, setAuditLogs] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchAuditLogs = async () => {
    setLoading(true);
    try {
      const response = await api.get("/audit");
      setAuditLogs(response.data);
    } catch (err) {
      setError(err?.response?.data?.message);
      toast.error("Error fetching audit logs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAuditLogs();
  }, []);

  const rows = auditLogs.map((item) => {
    return {
      id: item.id,
      noteId: item.noteId,
      actions: item.action,
      username: item.username,
      timestamp: moment(item.timestamp).format("MMMM DD, YYYY, hh:mm A"),
      noteid: item.noteId,
      note: item.noteContent,
    };
  });

  if (error) {
    return <Errors message={error} />;
  }

  return (
    <div className="p-6 bg-gray-50 min-h-[calc(100vh-74px)]">
      <h1 className="text-3xl font-bold text-center text-gray-800 uppercase mb-6">
        Audit Logs
      </h1>

      {loading ? (
        <div className="flex flex-col justify-center items-center h-72">
          <Blocks
            height="70"
            width="70"
            color="#4fa94d"
            ariaLabel="blocks-loading"
            wrapperClass="blocks-wrapper"
            visible={true}
          />
          <span className="text-gray-700 mt-2">Please wait...</span>
        </div>
      ) : (
        <div className="overflow-x-auto w-full rounded-lg shadow-md bg-white">
          <DataGrid
            rows={rows}
            columns={auditLogcolumns}
            pageSizeOptions={[6]}
            initialState={{
              pagination: { paginationModel: { pageSize: 6 } },
            }}
            disableRowSelectionOnClick
            className="w-full"
            autoHeight
          />
        </div>
      )}
    </div>
  );
};

export default AdminAuditLogs;
