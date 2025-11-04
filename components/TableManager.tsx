'use client';

import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  IconButton,
  Tooltip,
  AppBar,
  Toolbar,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ViewColumnIcon from '@mui/icons-material/ViewColumn';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setSearchTerm } from '@/store/tableSlice';
import { toggleTheme } from '@/store/themeSlice';
import DataTable from '@/components/DataTable';
import ManageColumnsModal from '@/components/ManageColumnsModal';
import CSVImport from '@/components/CSVImport';
import CSVExport from '@/components/CSVExport';

export default function TableManager() {
  const dispatch = useAppDispatch();
  const searchTerm = useAppSelector((state) => state.table.searchTerm);
  const themeMode = useAppSelector((state) => state.theme.mode);
  const [columnsModalOpen, setColumnsModalOpen] = useState(false);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchTerm(event.target.value));
  };

  return (
    <>
      <AppBar position="static" elevation={1}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            📊 Dynamic Data Table Manager
          </Typography>
          <Tooltip title={`Switch to ${themeMode === 'light' ? 'dark' : 'light'} mode`}>
            <IconButton onClick={() => dispatch(toggleTheme())} color="inherit">
              {themeMode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
            </IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
        <Paper elevation={3} sx={{ p: 3 }}>
          {/* Header with actions */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="h5" gutterBottom>
              Data Table
            </Typography>
            <Box
              sx={{
                display: 'flex',
                gap: 2,
                flexWrap: 'wrap',
                alignItems: 'center',
                mt: 2,
              }}
            >
              <TextField
                size="small"
                placeholder="Search all fields..."
                value={searchTerm}
                onChange={handleSearchChange}
                sx={{ flexGrow: 1, minWidth: 250 }}
                InputProps={{
                  startAdornment: <SearchIcon sx={{ mr: 1, color: 'action.active' }} />,
                }}
              />
              <Button
                variant="contained"
                startIcon={<ViewColumnIcon />}
                onClick={() => setColumnsModalOpen(true)}
              >
                Manage Columns
              </Button>
              <CSVImport />
              <CSVExport />
            </Box>
          </Box>

          {/* Table */}
          <DataTable />

          {/* Info */}
          <Box sx={{ mt: 2, p: 2, bgcolor: 'action.hover', borderRadius: 1 }}>
            <Typography variant="body2" color="text.secondary">
              💡 <strong>Tip:</strong> Double-click on any row to edit inline. Use sorting on
              column headers and search to filter data.
            </Typography>
          </Box>
        </Paper>

        {/* Manage Columns Modal */}
        <ManageColumnsModal open={columnsModalOpen} onClose={() => setColumnsModalOpen(false)} />
      </Container>
    </>
  );
}
