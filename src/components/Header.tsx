import React from 'react';
import { AppBar, Toolbar, Typography } from '@mui/material';
import ThemeSwitch from './ThemeSwitch';

interface HeaderProps {
  mode: string;
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ mode, toggleTheme }) => (
  <AppBar position="static">
    <Toolbar style={{ display: 'flex', justifyContent: 'space-between' }}>
      <Typography variant="h6" component="div">
        Customer Contractor App
      </Typography>
      <ThemeSwitch checked={mode === 'dark'} onChange={toggleTheme} />
    </Toolbar>
  </AppBar>
);

export default Header;
