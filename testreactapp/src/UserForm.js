import React, { useState } from 'react';
import { Button, Grid, Typography } from '@mui/material';

const UserForm = (props) => {

  // State for storing form data
  const [id, setId] = useState(0);
  const [name, setName] = useState('');

  return (
    <Grid
      container
      spacing={2}
      sx={{
        backgroundColor: '#ffffff',
        marginBottom: '30px',
        display: 'block',
      }}
    >

      {/* Form Heading */}
      <Grid item xs={12}>
        <Typography
          component={'h1'}
          sx={{
            color: '#000000',
            fontSize: '2rem',
            fontWeight: 'bold',
          }}
        >
          User Form
        </Typography>
      </Grid>

      {/* ID Input Field */}
      <Grid
        item
        xs={12}
        sm={6}
        sx={{
          display: 'flex',
          alignItems: 'center',
          marginBottom: '15px',
        }}
      >
        <Typography
          component={'label'}
          htmlFor="id"
          sx={{
            color: '#000000',
            marginRight: '20px',
            fontSize: '16px',
            width: '100px',
            display: 'block',
          }}
        >
          ID
        </Typography>

        <input
          type="number"
          id="id"
          name="id"
          style={{
            width: '400px',
            padding: '10px',
            borderRadius: '4px',
            border: '1px solid #ccc',
          }}
          value={id}
          onChange={(e) => setId(e.target.value)}
        />
      </Grid>

      {/* Name Input Field */}
      <Grid
        item
        xs={12}
        sm={6}
        sx={{
          display: 'flex',
          alignItems: 'center',
          marginBottom: '20px',
        }}
      >
        <Typography
          component={'label'}
          htmlFor="name"
          sx={{
            color: '#000000',
            marginRight: '20px',
            fontSize: '16px',
            width: '100px',
            display: 'block',
          }}
        >
          Name
        </Typography>

        <input
          type="text"
          id="name"
          name="name"
          style={{
            width: '400px',
            padding: '10px',
            borderRadius: '4px',
            border: '1px solid #ccc',
          }}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </Grid>

      {/* Submit Button */}
      <Grid item xs={12}>
        <Button
          sx={{
            margin: 'auto',
            marginBottom: '20px',
            backgroundColor: '#00c6e6',
            color: '#000000',
            marginLeft: '15px',
            marginTop: '20px',
            padding: '10px 20px',
            fontWeight: 'bold',
            '&:hover': {
              opacity: '0.7',
              backgroundColor: '#00c6e6',
            },
          }}
        >
          Add
        </Button>
      </Grid>

    </Grid>
  );
};

export default UserForm;