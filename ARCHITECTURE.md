# 🏗️ Architecture & Data Flow Diagrams

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Browser (localhost:3000)                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                     Next.js 14 App                       │   │
│  │                    (App Router)                          │   │
│  └─────────────────────────────────────────────────────────┘   │
│                              │                                    │
│  ┌───────────────────────────▼──────────────────────────────┐   │
│  │                    app/layout.tsx                         │   │
│  │                  (Root Layout)                            │   │
│  │                                                           │   │
│  │  ┌─────────────────────────────────────────────────┐    │   │
│  │  │          ReduxProvider                           │    │   │
│  │  │     (React-Redux Provider)                       │    │   │
│  │  │                                                   │    │   │
│  │  │  ┌──────────────────────────────────────────┐   │    │   │
│  │  │  │      PersistGate                          │   │    │   │
│  │  │  │   (Redux Persist)                         │   │    │   │
│  │  │  │                                            │   │    │   │
│  │  │  │  ┌──────────────────────────────────┐    │   │    │   │
│  │  │  │  │   MuiThemeProvider                │    │   │    │   │
│  │  │  │  │  (Material-UI Theme)              │    │   │    │   │
│  │  │  │  │                                    │    │   │    │   │
│  │  │  │  │  ┌──────────────────────────┐    │    │   │    │   │
│  │  │  │  │  │   app/page.tsx           │    │    │   │    │   │
│  │  │  │  │  │                           │    │    │   │    │   │
│  │  │  │  │  │  TableManager Component  │    │    │   │    │   │
│  │  │  │  │  └──────────────────────────┘    │    │   │    │   │
│  │  │  │  └──────────────────────────────────┘    │   │    │   │
│  │  │  └──────────────────────────────────────────┘   │    │   │
│  │  └─────────────────────────────────────────────────┘    │   │
│  └───────────────────────────────────────────────────────────┘   │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Component Tree

```
TableManager (Main Container)
│
├── AppBar (Header)
│   ├── Typography (Title)
│   └── IconButton (Theme Toggle)
│       └── Brightness4Icon / Brightness7Icon
│
├── Container
│   └── Paper
│       ├── Box (Header Actions)
│       │   ├── TextField (Search)
│       │   │   └── SearchIcon
│       │   ├── Button (Manage Columns)
│       │   │   └── ViewColumnIcon
│       │   ├── CSVImport
│       │   │   ├── input[type="file"]
│       │   │   ├── Button
│       │   │   │   └── UploadFileIcon
│       │   │   └── Snackbar (Success/Error)
│       │   └── CSVExport
│       │       └── Button
│       │           └── DownloadIcon
│       │
│       ├── DataTable
│       │   ├── TableContainer
│       │   │   └── Table
│       │   │       ├── TableHead
│       │   │       │   └── TableRow
│       │   │       │       ├── TableCell (with TableSortLabel)
│       │   │       │       └── ...more cells
│       │   │       └── TableBody
│       │   │           └── TableRow (for each data row)
│       │   │               ├── TableCell (editable with TextField)
│       │   │               └── TableCell (Actions)
│       │   │                   ├── IconButton (Edit)
│       │   │                   │   └── EditIcon
│       │   │                   ├── IconButton (Save)
│       │   │                   │   └── SaveIcon
│       │   │                   ├── IconButton (Cancel)
│       │   │                   │   └── CancelIcon
│       │   │                   └── IconButton (Delete)
│       │   │                       └── DeleteIcon
│       │   └── TablePagination
│       │
│       ├── Box (Info Tip)
│       │
│       └── ManageColumnsModal
│           └── Dialog
│               ├── DialogTitle
│               │   └── IconButton (Close)
│               │       └── CloseIcon
│               ├── DialogContent
│               │   ├── Box (Add Column)
│               │   │   ├── TextField
│               │   │   └── Button
│               │   ├── Divider
│               │   └── Box (Column Visibility)
│               │       └── FormControlLabel (for each column)
│               │           └── Checkbox
│               └── DialogActions
│                   └── Button (Done)
```

---

## Redux State Structure

```javascript
{
  // Table State
  table: {
    rows: [                          // Array of table rows
      {
        id: "1",
        name: "John Doe",
        email: "john@example.com",
        age: 28,
        role: "Developer",
        // ...dynamic fields
      },
      // ...more rows
    ],
    
    columns: [                       // Column definitions
      {
        id: "name",
        label: "Name",
        visible: true,
        sortable: true,
        editable: true
      },
      // ...more columns
    ],
    
    searchTerm: "",                  // Current search query
    currentPage: 0,                  // Current page (0-indexed)
    rowsPerPage: 10,                 // Always 10
    
    sortConfig: {                    // Sorting state
      key: "age",                    // Column being sorted
      direction: "asc"               // asc | desc | null
    },
    
    editingRows: ["1", "5"]          // IDs of rows being edited
  },
  
  // Theme State
  theme: {
    mode: "light"                    // light | dark
  }
}
```

---

## Data Flow Diagrams

### 1. Search Flow

```
User types in search box
        ↓
onChange event fires
        ↓
dispatch(setSearchTerm("Developer"))
        ↓
tableSlice reducer updates state.searchTerm
        ↓
Redux Persist saves to localStorage
        ↓
useAppSelector triggers re-render
        ↓
useMemo recalculates filtered rows
        ↓
DataTable displays filtered results
        ↓
Pagination resets to page 0
```

### 2. Sort Flow

```
User clicks column header
        ↓
onClick event fires
        ↓
dispatch(toggleSort("age"))
        ↓
tableSlice reducer updates sortConfig
  • If key matches: toggle direction (asc → desc → null)
  • If key different: set key and direction to asc
        ↓
Redux Persist saves to localStorage
        ↓
useAppSelector triggers re-render
        ↓
useMemo recalculates sorted rows
        ↓
DataTable displays sorted results
```

### 3. Edit Flow

```
User double-clicks row
        ↓
onDoubleClick event fires
        ↓
dispatch(startEditingRow(rowId))
        ↓
tableSlice adds rowId to editingRows array
        ↓
useAppSelector triggers re-render
        ↓
DataTable renders TextField for each cell
        ↓
User edits fields
        ↓
Local state (editedData) updated
        ↓
User clicks Save button
        ↓
dispatch(updateRow(updatedRow))
        ↓
tableSlice updates row in rows array
        ↓
dispatch(stopEditingRow(rowId))
        ↓
tableSlice removes rowId from editingRows
        ↓
Redux Persist saves to localStorage
        ↓
DataTable shows updated data
```

### 4. Delete Flow

```
User clicks delete icon
        ↓
onClick event fires
        ↓
setDeleteDialogOpen(true)
        ↓
Dialog appears
        ↓
User clicks "Delete" button
        ↓
dispatch(deleteRow(rowId))
        ↓
tableSlice filters out row from rows array
        ↓
Redux Persist saves to localStorage
        ↓
useAppSelector triggers re-render
        ↓
DataTable displays updated table
```

### 5. Column Management Flow

```
User clicks "Manage Columns"
        ↓
setColumnsModalOpen(true)
        ↓
Modal appears
        ↓
User types "Department" and clicks "Add"
        ↓
dispatch(addColumn({
  id: "department",
  label: "Department",
  visible: true,
  sortable: true,
  editable: true
}))
        ↓
tableSlice adds column to columns array
        ↓
Redux Persist saves to localStorage
        ↓
Modal closes
        ↓
DataTable renders new column
        ↓
OR
        ↓
User unchecks "Email"
        ↓
dispatch(toggleColumnVisibility("email"))
        ↓
tableSlice toggles column.visible
        ↓
Redux Persist saves to localStorage
        ↓
DataTable filters out hidden column
```

### 6. CSV Import Flow

```
User clicks "Import CSV"
        ↓
File input opens
        ↓
User selects CSV file
        ↓
onChange event fires
        ↓
PapaParse.parse(file)
        ↓
Parse headers into column definitions
        ↓
Parse rows into table data
        ↓
Validate data (check for errors)
        ↓
dispatch(setColumns(newColumns))
        ↓
dispatch(setRows(newRows))
        ↓
tableSlice updates state
        ↓
Redux Persist saves to localStorage
        ↓
Success Snackbar appears
        ↓
DataTable displays imported data
```

### 7. CSV Export Flow

```
User clicks "Export CSV"
        ↓
Get visible columns from state
        ↓
Filter rows to only include visible columns
        ↓
Map rows to export format:
  {
    "Name": "John Doe",
    "Age": 28,
    ...
  }
        ↓
Papa.unparse(exportData)
        ↓
Create Blob from CSV string
        ↓
FileSaver.saveAs(blob, filename)
        ↓
Browser downloads file
```

### 8. Theme Toggle Flow

```
User clicks sun/moon icon
        ↓
onClick event fires
        ↓
dispatch(toggleTheme())
        ↓
themeSlice updates mode (light ↔ dark)
        ↓
Redux Persist saves to localStorage
        ↓
useAppSelector triggers re-render
        ↓
useMemo recalculates theme object
        ↓
MUI ThemeProvider updates
        ↓
All components re-render with new theme
        ↓
Colors, backgrounds, text updated
```

---

## State Persistence Flow

```
Redux Action Dispatched
        ↓
Reducer Updates State
        ↓
Redux Persist Middleware Intercepts
        ↓
State Serialized to JSON
        ↓
Saved to localStorage
        ↓
        ↓
On Page Refresh:
        ↓
PersistGate loads
        ↓
Read from localStorage
        ↓
Deserialize JSON to State
        ↓
Rehydrate Redux Store
        ↓
Components Render with Restored State
```

---

## File Dependencies

```
app/layout.tsx
  → components/ReduxProvider.tsx
      → store/store.ts
          → store/tableSlice.ts
              → types/table.ts
          → store/themeSlice.ts
      → redux-persist
  → components/MuiThemeProvider.tsx
      → store/hooks.ts
      → @mui/material

app/page.tsx
  → components/TableManager.tsx
      → components/DataTable.tsx
          → store/hooks.ts
          → store/tableSlice.ts
          → types/table.ts
      → components/ManageColumnsModal.tsx
          → store/hooks.ts
          → store/tableSlice.ts
      → components/CSVImport.tsx
          → papaparse
          → store/hooks.ts
      → components/CSVExport.tsx
          → file-saver
          → papaparse
          → store/hooks.ts
```

---

## Technology Stack Layers

```
┌─────────────────────────────────────────┐
│         User Interface Layer             │
│                                          │
│  • Material-UI Components                │
│  • Icons                                 │
│  • Theme System                          │
│  • Responsive Layout                     │
└─────────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────────┐
│        React Component Layer             │
│                                          │
│  • Functional Components                 │
│  • Hooks (useState, useMemo, useRef)     │
│  • Event Handlers                        │
│  • Props & Composition                   │
└─────────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────────┐
│       State Management Layer             │
│                                          │
│  • Redux Store                           │
│  • Redux Toolkit Slices                  │
│  • Action Creators                       │
│  • Selectors                             │
│  • Typed Hooks                           │
└─────────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────────┐
│         Persistence Layer                │
│                                          │
│  • Redux Persist                         │
│  • localStorage                          │
│  • State Serialization                   │
└─────────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────────┐
│          Data Layer                      │
│                                          │
│  • CSV Parsing (PapaParse)               │
│  • CSV Export (FileSaver)                │
│  • Data Validation                       │
│  • Type Checking (TypeScript)            │
└─────────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────────┐
│       Framework Layer                    │
│                                          │
│  • Next.js 14 (App Router)               │
│  • React 18                              │
│  • TypeScript Compiler                   │
│  • Node.js Runtime                       │
└─────────────────────────────────────────┘
```

---

## Request/Response Flow

### Client-Side Only (No Backend)

```
Browser
   ↕
Next.js Dev Server (npm run dev)
   ↕
React Components
   ↕
Redux Store
   ↕
localStorage (Browser Storage)
```

**Note**: This is a fully client-side application. All data is stored in browser localStorage. No backend API is required.

---

## Build & Deploy Flow

```
Source Code (TypeScript/React)
        ↓
npm run build
        ↓
TypeScript Compiler (tsc)
        ↓
Next.js Compiler
        ↓
Webpack/Turbopack Bundling
        ↓
Optimization (minification, tree-shaking)
        ↓
Static Files Generated (.next folder)
        ↓
Deploy to Hosting
  • Vercel
  • Netlify
  • AWS Amplify
  • Or any Node.js host
        ↓
Production Server
        ↓
User Browser
```

---

This architecture provides:
- ✅ Separation of concerns
- ✅ Unidirectional data flow
- ✅ Type safety throughout
- ✅ Persistent state
- ✅ Scalable structure
- ✅ Easy to maintain
- ✅ Easy to test
