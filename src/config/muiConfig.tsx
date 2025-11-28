import {ThemeProvider, CssBaseline} from '@mui/material';
import React from 'react';

export function MuiProvider({theme, children}: { theme: any; children: React.ReactNode }) {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
        </ThemeProvider>
    );
}

