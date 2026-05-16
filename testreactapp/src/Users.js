import React from 'react';
import { Box } from "@mui/material";
import UserForm from "./UserForm";
import UsersTable from "./UsersTable";

// Mock data array exactly as shown in your video tutorial
const users = [
  {
    id: 1,
    name: 'Prasadi',
  },
  {
    id: 3,
    name: 'Madhushi',
  },
];

const Users = () => {
  return (
    <Box
      sx={{
        width: 'calc(100% - 100px)',
        margin: 'auto',
        marginTop: '100px',
      }}
    >
      {/* Rendering the User Entry Form */}
      <UserForm />
      
      {/* Rendering the Users Table Component and passing data via rows prop */}
      <UsersTable rows={users} />
    </Box>
  );
};

export default Users;