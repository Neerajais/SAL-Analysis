'use client';

import { useMemo } from 'react';
import { DashboardData } from '@/lib/calculations';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

interface StatusSlicerProps {
  data: DashboardData[];
  selectedStatuses: Set<string>;
  onStatusSelect: (statuses: Set<string>) => void;
}

export default function StatusSlicer({
  data,
  selectedStatuses,
  onStatusSelect,
}: StatusSlicerProps) {
  // Get unique statuses dynamically from data
  const statuses = useMemo(() => {
    const statusSet = new Set<string>();
    data.forEach(row => {
      if (row.Status?.trim()) {
        statusSet.add(row.Status.trim());
      }
    });
    return Array.from(statusSet).sort();
  }, [data]);

  const handleStatusToggle = (status: string) => {
    const newSelected = new Set(selectedStatuses);
    if (newSelected.has(status)) {
      newSelected.delete(status);
    } else {
      newSelected.add(status);
    }
    onStatusSelect(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedStatuses.size === statuses.length) {
      // Deselect all
      onStatusSelect(new Set());
    } else {
      // Select all
      onStatusSelect(new Set(statuses));
    }
  };

  const handleClearAll = () => {
    onStatusSelect(new Set());
  };

  const isAllSelected = statuses.length > 0 && selectedStatuses.size === statuses.length;
  const isPartialSelected = selectedStatuses.size > 0 && selectedStatuses.size < statuses.length;

  return (
    <div className="flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Status</h3>
        <div className="text-xs text-muted-foreground">
          {selectedStatuses.size > 0 ? `${selectedStatuses.size}/${statuses.length}` : 'All'}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        <button
          onClick={handleSelectAll}
          className={`text-xs font-medium px-3 py-1.5 rounded transition-all ${
            isAllSelected
              ? 'bg-primary text-primary-foreground'
              : isPartialSelected
                ? 'bg-primary/50 text-primary-foreground'
                : 'bg-secondary text-foreground hover:bg-secondary/80'
          }`}
        >
          Select All
        </button>
        {selectedStatuses.size > 0 && (
          <button
            onClick={handleClearAll}
            className="text-xs font-medium px-3 py-1.5 rounded bg-secondary text-foreground hover:bg-secondary/80 transition-all flex items-center gap-1"
          >
            <X className="w-3 h-3" />
            Clear
          </button>
        )}
      </div>

      {/* Status Buttons */}
      <div className="flex flex-col gap-2 max-h-96 overflow-y-auto pr-1">
        {statuses.map(status => (
          <button
            key={status}
            onClick={() => handleStatusToggle(status)}
            className={`px-3 py-2 rounded text-sm font-semibold transition-all text-left border-2 ${
              selectedStatuses.has(status)
                ? 'bg-primary text-white border-primary shadow-md'
                : 'bg-muted text-foreground border-transparent hover:bg-muted/80'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Info text */}
      {statuses.length === 0 && (
        <p className="text-xs text-muted-foreground text-center py-4">
          No data available
        </p>
      )}

      {selectedStatuses.size > 0 && (
        <div className="text-xs text-muted-foreground bg-secondary/50 rounded p-2">
          <p>
            Showing data for{' '}
            <span className="font-medium text-foreground">{selectedStatuses.size}</span>{' '}
            {selectedStatuses.size === 1 ? 'status' : 'statuses'}
          </p>
        </div>
      )}
    </div>
  );
}
