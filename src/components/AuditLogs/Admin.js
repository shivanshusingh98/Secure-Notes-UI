import React from "react";
import { Route, Routes } from "react-router-dom";
import AdminSidebar from "./AdminAreaSidebar";
import UserList from "./UserList";
import UserDetails from "./UserDetails";
import { useMyContext } from "../../store/ContextApi";
import AuditLogsDetails from "./AuditLogsDetails";
import AdminAuditLogs from "./AdminAuditLogs";

const Admin = () => {
  const { openSidebar } = useMyContext();

  return (
<div className="min-h-[calc(100vh-74px)] flex justify-center items-start
                    bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364]
                    text-white">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main content area */}
      <div
        className={`
          flex-1 transition-all duration-300
          overflow-auto
          p-6 sm:p-8
          ${openSidebar ? "lg:ml-52" : "lg:ml-0"} 
          ml-0
        `}
      >
        <Routes>
          <Route path="audit-logs" element={<AdminAuditLogs />} />
          <Route path="audit-logs/:noteId" element={<AuditLogsDetails />} />
          <Route path="users" element={<UserList />} />
          <Route path="users/:userId" element={<UserDetails />} />
        </Routes>
      </div>
    </div>
  );
};

export default Admin;
