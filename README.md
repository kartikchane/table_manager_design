# Dynamic Data Table Manager

A modern, feature-rich data table manager built with Next.js 14, Redux Toolkit, and Material-UI.

## 🚀 Features

### Core Features ✅
- **Table View**: Display data with sortable columns (Name, Email, Age, Role)
- **Sorting**: Click column headers to toggle ASC/DESC sorting
- **Global Search**: Search across all fields in real-time
- **Pagination**: Client-side pagination with 10 rows per page
- **Dynamic Columns**: Add custom fields and show/hide columns
- **Column Management**: Manage columns modal with add/remove functionality
- **CSV Import**: Upload and parse CSV files with validation
- **CSV Export**: Export current view with only visible columns
- **State Persistence**: Column visibility and theme persisted to localStorage

### Bonus Features ✅
- **Inline Editing**: Double-click rows to edit fields inline
- **Row Actions**: Edit and Delete buttons with confirmation dialogs
- **Input Validation**: Age field validated as number
- **Theme Toggle**: Light/Dark mode with MUI theming
- **Responsive Design**: Fully responsive layout
- **Save/Cancel**: Individual row save/cancel when editing

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **State Management**: Redux Toolkit
- **UI Library**: Material-UI (MUI) v5
- **State Persistence**: Redux Persist
- **CSV Parsing**: PapaParse
- **CSV Export**: FileSaver.js
- **Styling**: MUI's built-in theming system

## 📦 Installation

1. Navigate to the project directory:
```bash
cd d:\demo_project\table_manager
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
table_manager/
├── app/
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/
│   ├── DataTable.tsx      # Main table component
│   ├── TableManager.tsx   # Main container component
│   ├── ManageColumnsModal.tsx  # Column management modal
│   ├── CSVImport.tsx      # CSV import functionality
│   ├── CSVExport.tsx      # CSV export functionality
│   ├── ReduxProvider.tsx  # Redux provider wrapper
│   └── MuiThemeProvider.tsx    # MUI theme provider
├── store/
│   ├── store.ts           # Redux store configuration
│   ├── tableSlice.ts      # Table state slice
│   ├── themeSlice.ts      # Theme state slice
│   └── hooks.ts           # Typed Redux hooks
├── types/
│   └── table.ts           # TypeScript interfaces
├── package.json
├── tsconfig.json
├── next.config.js
└── README.md
```

## 🎯 Usage

### Managing Data
- **Search**: Use the search bar to filter rows across all fields
- **Sort**: Click on column headers to sort (ASC → DESC → None)
- **Edit**: Double-click any row or click the edit icon to modify data
- **Delete**: Click the delete icon and confirm to remove a row

### Managing Columns
1. Click "Manage Columns" button
2. Add new columns by entering a name and clicking "Add"
3. Toggle column visibility using checkboxes
4. Changes are automatically saved and persisted

### Import/Export
- **Import**: Click "Import CSV", select a CSV file, and data will be loaded
- **Export**: Click "Export CSV" to download current visible data

### Theme
- Toggle between light and dark mode using the sun/moon icon in the header

## 🔧 Configuration

The table comes with default sample data (12 rows). You can modify the initial state in `store/tableSlice.ts`.

## 📝 Notes

- All column visibility preferences are persisted to localStorage
- Theme preference is also saved locally
- CSV import validates file format and shows errors
- Age field is validated as a number during editing
- Inline editing supports save/cancel actions

## 🚀 Build for Production

```bash
npm run build
npm start
```

## 📄 License

This project is created as an interview task demonstration.
