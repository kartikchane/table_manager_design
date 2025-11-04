'use client';

import React from 'react';
import { Button } from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import { saveAs } from 'file-saver';
import Papa from 'papaparse';
import { useAppSelector } from '@/store/hooks';

export default function CSVExport() {
  const { rows, columns } = useAppSelector((state) => state.table);

  const handleExport = () => {
    // Get only visible columns
    const visibleColumns = columns.filter((col) => col.visible);

    // Map rows to only include visible columns
    const exportData = rows.map((row) => {
      const exportRow: any = {};
      visibleColumns.forEach((col) => {
        exportRow[col.label] = row[col.id] ?? '';
      });
      return exportRow;
    });

    // Convert to CSV
    const csv = Papa.unparse(exportData);

    // Create blob and download
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, `table-export-${new Date().toISOString().split('T')[0]}.csv`);
  };

  return (
    <Button variant="outlined" startIcon={<DownloadIcon />} onClick={handleExport}>
      Export CSV
    </Button>
  );
}
