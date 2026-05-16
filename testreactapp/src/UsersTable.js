import React from 'react';
import { Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';

const UsersTable = ({ rows }) => {
  return (
    <TableContainer component={Paper}>
      <Table>
        {/* Table Header Section */}
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>

        {/* Table Body Section */}
        <TableBody>
          {rows && rows.length > 0 ? (
            rows.map((row) => (
              <TableRow 
                key={row.id} 
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                {/* User ID Cell */}
                <TableCell component="th" scope="row">
                  {row.id}
                </TableCell>
                
                {/* User Name Cell */}
                <TableCell component="th" scope="row">
                  {row.name}
                </TableCell>
                
                {/* Action Buttons Cell */}
                <TableCell>
                  {/* Update Button */}
                  <Button
                    sx={{ margin: '0px 10px' }}
                    onClick={() => {}}
                  >
                    Update
                  </Button>
                  
                  {/* Delete Button */}
                  <Button
                    sx={{ margin: '0px 10px' }}
                    onClick={() => {}}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))
          ) : (
            // Fallback row if there is no user data available
            <TableRow>
              <TableCell colSpan={3} align="center">
                No users available
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default UsersTable;