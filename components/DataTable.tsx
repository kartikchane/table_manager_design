'use client';

import React, { useState, useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  IconButton,
  TextField,
  Box,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TableSortLabel,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  deleteRow,
  updateRow,
  setCurrentPage,
  toggleSort,
  startEditingRow,
  stopEditingRow,
} from '@/store/tableSlice';
import { TableRow as TableRowType } from '@/types/table';

export default function DataTable() {
  const dispatch = useAppDispatch();
  const { rows, columns, searchTerm, currentPage, rowsPerPage, sortConfig, editingRows } =
    useAppSelector((state) => state.table);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [rowToDelete, setRowToDelete] = useState<string | null>(null);
  const [editedData, setEditedData] = useState<{ [key: string]: TableRowType }>({});

  // Filter visible columns
  const visibleColumns = columns.filter((col) => col.visible);

  // Filter and sort data
  const filteredAndSortedRows = useMemo(() => {
    let filtered = rows.filter((row) => {
      const searchLower = searchTerm.toLowerCase();
      return visibleColumns.some((col) => {
        const value = row[col.id];
        return value?.toString().toLowerCase().includes(searchLower);
      });
    });

    if (sortConfig.key && sortConfig.direction) {
      filtered = [...filtered].sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];

        if (aVal === bVal) return 0;

        const comparison = aVal < bVal ? -1 : 1;
        return sortConfig.direction === 'asc' ? comparison : -comparison;
      });
    }

    return filtered;
  }, [rows, searchTerm, sortConfig, visibleColumns]);

  // Paginate
  const paginatedRows = useMemo(() => {
    const startIndex = currentPage * rowsPerPage;
    return filteredAndSortedRows.slice(startIndex, startIndex + rowsPerPage);
  }, [filteredAndSortedRows, currentPage, rowsPerPage]);

  const handleChangePage = (event: unknown, newPage: number) => {
    dispatch(setCurrentPage(newPage));
  };

  const handleSort = (columnId: string) => {
    dispatch(toggleSort(columnId));
  };

  const handleDeleteClick = (rowId: string) => {
    setRowToDelete(rowId);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (rowToDelete) {
      dispatch(deleteRow(rowToDelete));
      setDeleteDialogOpen(false);
      setRowToDelete(null);
    }
  };

  const handleEditClick = (row: TableRowType) => {
    dispatch(startEditingRow(row.id));
    setEditedData({ ...editedData, [row.id]: { ...row } });
  };

  const handleSaveClick = (rowId: string) => {
    if (editedData[rowId]) {
      dispatch(updateRow(editedData[rowId]));
      dispatch(stopEditingRow(rowId));
      const newEditedData = { ...editedData };
      delete newEditedData[rowId];
      setEditedData(newEditedData);
    }
  };

  const handleCancelClick = (rowId: string) => {
    dispatch(stopEditingRow(rowId));
    const newEditedData = { ...editedData };
    delete newEditedData[rowId];
    setEditedData(newEditedData);
  };

  const handleFieldChange = (rowId: string, field: string, value: string) => {
    setEditedData({
      ...editedData,
      [rowId]: {
        ...editedData[rowId],
        [field]: field === 'age' ? (isNaN(Number(value)) ? editedData[rowId][field] : Number(value)) : value,
      },
    });
  };

  const isEditing = (rowId: string) => editingRows.includes(rowId);

  return (
    <>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow>
              {visibleColumns.map((column) => (
                <TableCell key={column.id}>
                  {column.sortable ? (
                    <TableSortLabel
                      active={sortConfig.key === column.id}
                      direction={sortConfig.key === column.id && sortConfig.direction ? sortConfig.direction : 'asc'}
                      onClick={() => handleSort(column.id)}
                    >
                      {column.label}
                    </TableSortLabel>
                  ) : (
                    column.label
                  )}
                </TableCell>
              ))}
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedRows.map((row) => {
              const editing = isEditing(row.id);
              const currentData = editing ? editedData[row.id] : row;

              return (
                <TableRow
                  key={row.id}
                  sx={{
                    '&:last-child td, &:last-child th': { border: 0 },
                    backgroundColor: editing ? 'action.hover' : 'inherit',
                  }}
                  onDoubleClick={() => !editing && handleEditClick(row)}
                >
                  {visibleColumns.map((column) => (
                    <TableCell key={column.id}>
                      {editing && column.editable ? (
                        <TextField
                          size="small"
                          value={currentData[column.id]}
                          onChange={(e) => handleFieldChange(row.id, column.id, e.target.value)}
                          type={column.id === 'age' ? 'number' : 'text'}
                          fullWidth
                        />
                      ) : (
                        currentData[column.id]
                      )}
                    </TableCell>
                  ))}
                  <TableCell align="right">
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 0.5 }}>
                      {editing ? (
                        <>
                          <Tooltip title="Save">
                            <IconButton size="small" color="primary" onClick={() => handleSaveClick(row.id)}>
                              <SaveIcon />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Cancel">
                            <IconButton size="small" onClick={() => handleCancelClick(row.id)}>
                              <CancelIcon />
                            </IconButton>
                          </Tooltip>
                        </>
                      ) : (
                        <>
                          <Tooltip title="Edit">
                            <IconButton size="small" onClick={() => handleEditClick(row)}>
                              <EditIcon />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete">
                            <IconButton size="small" color="error" onClick={() => handleDeleteClick(row.id)}>
                              <DeleteIcon />
                            </IconButton>
                          </Tooltip>
                        </>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        rowsPerPageOptions={[10]}
        component="div"
        count={filteredAndSortedRows.length}
        rowsPerPage={rowsPerPage}
        page={currentPage}
        onPageChange={handleChangePage}
      />

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>Are you sure you want to delete this row?</DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
