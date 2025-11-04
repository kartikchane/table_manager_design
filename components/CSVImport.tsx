'use client';

import React, { useRef } from 'react';
import { Button, Box, Alert, Snackbar } from '@mui/material';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import Papa from 'papaparse';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setRows, setColumns } from '@/store/tableSlice';
import { TableRow, Column } from '@/types/table';

export default function CSVImport() {
  const dispatch = useAppDispatch();
  const columns = useAppSelector((state) => state.table.columns);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState(false);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.csv')) {
      setError('Please upload a valid CSV file');
      return;
    }

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          if (results.errors.length > 0) {
            setError(`CSV parsing error: ${results.errors[0].message}`);
            return;
          }

          const data = results.data as any[];
          if (data.length === 0) {
            setError('CSV file is empty');
            return;
          }

          // Get headers from CSV
          const headers = Object.keys(data[0]);

          // Create new columns from CSV headers
          const newColumns: Column[] = headers.map((header) => ({
            id: header.toLowerCase().replace(/\s+/g, '_'),
            label: header,
            visible: true,
            sortable: true,
            editable: true,
          }));

          // Create rows with IDs
          const newRows: TableRow[] = data.map((row, index) => {
            const newRow: TableRow = {
              id: `imported_${Date.now()}_${index}`,
              name: '',
              email: '',
              age: 0,
              role: '',
            };

            headers.forEach((header) => {
              const columnId = header.toLowerCase().replace(/\s+/g, '_');
              let value = row[header];

              // Try to convert to number if applicable
              if (columnId === 'age' || !isNaN(Number(value))) {
                const numValue = Number(value);
                if (!isNaN(numValue)) {
                  value = numValue;
                }
              }

              newRow[columnId] = value;
            });

            return newRow;
          });

          // Update Redux store
          dispatch(setColumns(newColumns));
          dispatch(setRows(newRows));
          setSuccess(true);

          // Reset file input
          if (fileInputRef.current) {
            fileInputRef.current.value = '';
          }
        } catch (err) {
          setError('Error processing CSV file');
          console.error(err);
        }
      },
      error: (error) => {
        setError(`Failed to parse CSV: ${error.message}`);
      },
    });
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        style={{ display: 'none' }}
        onChange={handleFileUpload}
      />
      <Button
        variant="outlined"
        startIcon={<UploadFileIcon />}
        onClick={() => fileInputRef.current?.click()}
      >
        Import CSV
      </Button>

      <Snackbar
        open={!!error}
        autoHideDuration={6000}
        onClose={() => setError(null)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={() => setError(null)} severity="error" sx={{ width: '100%' }}>
          {error}
        </Alert>
      </Snackbar>

      <Snackbar
        open={success}
        autoHideDuration={3000}
        onClose={() => setSuccess(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={() => setSuccess(false)} severity="success" sx={{ width: '100%' }}>
          CSV imported successfully!
        </Alert>
      </Snackbar>
    </>
  );
}
