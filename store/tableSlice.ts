import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TableRow, Column, SortConfig } from '@/types/table';

interface TableState {
  rows: TableRow[];
  columns: Column[];
  searchTerm: string;
  currentPage: number;
  rowsPerPage: number;
  sortConfig: SortConfig;
  editingRows: string[];
}

const defaultColumns: Column[] = [
  { id: 'name', label: 'Name', visible: true, sortable: true, editable: true },
  { id: 'email', label: 'Email', visible: true, sortable: true, editable: true },
  { id: 'age', label: 'Age', visible: true, sortable: true, editable: true },
  { id: 'role', label: 'Role', visible: true, sortable: true, editable: true },
];

const defaultRows: TableRow[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', age: 28, role: 'Developer' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', age: 32, role: 'Designer' },
  { id: '3', name: 'Bob Johnson', email: 'bob@example.com', age: 45, role: 'Manager' },
  { id: '4', name: 'Alice Williams', email: 'alice@example.com', age: 29, role: 'Developer' },
  { id: '5', name: 'Charlie Brown', email: 'charlie@example.com', age: 35, role: 'Team Lead' },
  { id: '6', name: 'Diana Prince', email: 'diana@example.com', age: 30, role: 'Designer' },
  { id: '7', name: 'Edward Norton', email: 'edward@example.com', age: 38, role: 'Developer' },
  { id: '8', name: 'Fiona Apple', email: 'fiona@example.com', age: 27, role: 'QA Engineer' },
  { id: '9', name: 'George Martin', email: 'george@example.com', age: 42, role: 'Manager' },
  { id: '10', name: 'Helen Mirren', email: 'helen@example.com', age: 33, role: 'Designer' },
  { id: '11', name: 'Ian McKellen', email: 'ian@example.com', age: 50, role: 'Architect' },
  { id: '12', name: 'Julia Roberts', email: 'julia@example.com', age: 31, role: 'Developer' },
];

const initialState: TableState = {
  rows: defaultRows,
  columns: defaultColumns,
  searchTerm: '',
  currentPage: 0,
  rowsPerPage: 10,
  sortConfig: { key: '', direction: null },
  editingRows: [],
};

const tableSlice = createSlice({
  name: 'table',
  initialState,
  reducers: {
    setRows: (state, action: PayloadAction<TableRow[]>) => {
      state.rows = action.payload;
    },
    addRow: (state, action: PayloadAction<TableRow>) => {
      state.rows.push(action.payload);
    },
    updateRow: (state, action: PayloadAction<TableRow>) => {
      const index = state.rows.findIndex(row => row.id === action.payload.id);
      if (index !== -1) {
        state.rows[index] = action.payload;
      }
    },
    deleteRow: (state, action: PayloadAction<string>) => {
      state.rows = state.rows.filter(row => row.id !== action.payload);
    },
    setColumns: (state, action: PayloadAction<Column[]>) => {
      state.columns = action.payload;
    },
    addColumn: (state, action: PayloadAction<Column>) => {
      state.columns.push(action.payload);
    },
    toggleColumnVisibility: (state, action: PayloadAction<string>) => {
      const column = state.columns.find(col => col.id === action.payload);
      if (column) {
        column.visible = !column.visible;
      }
    },
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
      state.currentPage = 0; // Reset to first page on search
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    setSortConfig: (state, action: PayloadAction<SortConfig>) => {
      state.sortConfig = action.payload;
    },
    toggleSort: (state, action: PayloadAction<string>) => {
      const key = action.payload;
      if (state.sortConfig.key === key) {
        // Toggle through asc -> desc -> null
        if (state.sortConfig.direction === 'asc') {
          state.sortConfig.direction = 'desc';
        } else if (state.sortConfig.direction === 'desc') {
          state.sortConfig.direction = null;
          state.sortConfig.key = '';
        }
      } else {
        state.sortConfig.key = key;
        state.sortConfig.direction = 'asc';
      }
    },
    startEditingRow: (state, action: PayloadAction<string>) => {
      if (!state.editingRows.includes(action.payload)) {
        state.editingRows.push(action.payload);
      }
    },
    stopEditingRow: (state, action: PayloadAction<string>) => {
      state.editingRows = state.editingRows.filter(id => id !== action.payload);
    },
    cancelAllEditing: (state) => {
      state.editingRows = [];
    },
  },
});

export const {
  setRows,
  addRow,
  updateRow,
  deleteRow,
  setColumns,
  addColumn,
  toggleColumnVisibility,
  setSearchTerm,
  setCurrentPage,
  setSortConfig,
  toggleSort,
  startEditingRow,
  stopEditingRow,
  cancelAllEditing,
} = tableSlice.actions;

export default tableSlice.reducer;
