export interface TableRow {
  id: string;
  name: string;
  email: string;
  age: number;
  role: string;
  [key: string]: string | number; // For dynamic columns
}

export interface Column {
  id: string;
  label: string;
  visible: boolean;
  sortable: boolean;
  editable: boolean;
}

export interface SortConfig {
  key: string;
  direction: 'asc' | 'desc' | null;
}

export interface TableState {
  rows: TableRow[];
  columns: Column[];
  searchTerm: string;
  currentPage: number;
  rowsPerPage: number;
  sortConfig: SortConfig;
  editingRows: Set<string>;
}

export interface ThemeState {
  mode: 'light' | 'dark';
}
