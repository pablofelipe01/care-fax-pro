'use client';

import React, { useState, useMemo } from 'react';
import { Download, Filter, Search, CheckCircle, AlertTriangle, Eye } from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
  Input,
  Select,
  Badge,
  Table,
  EmptyState,
  Modal
} from '@/components/ui';
import { searchHistory } from '@/data/mock-data';
import { formatDate, downloadCSV } from '@/lib/utils';
import { SearchHistoryItem } from '@/types';

export default function HistoryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [resultFilter, setResultFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<string>('all');
  const [sortKey, setSortKey] = useState<string>('date');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [selectedItem, setSelectedItem] = useState<SearchHistoryItem | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const filteredData = useMemo(() => {
    let data = [...searchHistory];

    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      data = data.filter(
        (item) =>
          item.name.toLowerCase().includes(term) ||
          item.ssn.toLowerCase().includes(term)
      );
    }

    // Result filter
    if (resultFilter !== 'all') {
      data = data.filter((item) => item.result === resultFilter);
    }

    // Date filter
    if (dateFilter !== 'all') {
      const now = new Date();
      const filterDate = new Date();

      switch (dateFilter) {
        case '7days':
          filterDate.setDate(now.getDate() - 7);
          break;
        case '30days':
          filterDate.setDate(now.getDate() - 30);
          break;
        case '90days':
          filterDate.setDate(now.getDate() - 90);
          break;
      }

      data = data.filter((item) => new Date(item.date) >= filterDate);
    }

    // Sorting
    data.sort((a, b) => {
      let comparison = 0;
      switch (sortKey) {
        case 'date':
          comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
          break;
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'result':
          comparison = a.result.localeCompare(b.result);
          break;
      }
      return sortDirection === 'asc' ? comparison : -comparison;
    });

    return data;
  }, [searchTerm, resultFilter, dateFilter, sortKey, sortDirection]);

  const handleSort = (key: string, direction: 'asc' | 'desc') => {
    setSortKey(key);
    setSortDirection(direction);
  };

  const handleExportCSV = () => {
    const exportData = filteredData.map((item) => ({
      Date: formatDate(item.date),
      Name: item.name,
      SSN: item.ssn,
      Result: item.result === 'clean' ? 'Clean' : 'Blacklisted'
    }));
    downloadCSV(exportData, `carefax-search-history-${new Date().toISOString().split('T')[0]}.csv`);
  };

  const handleViewDetails = (item: SearchHistoryItem) => {
    setSelectedItem(item);
    setShowDetailModal(true);
  };

  const columns = [
    {
      key: 'date',
      header: 'Date',
      sortable: true,
      render: (item: SearchHistoryItem) => (
        <span className="text-[#6c757d]">{formatDate(item.date)}</span>
      )
    },
    {
      key: 'name',
      header: 'Name',
      sortable: true,
      render: (item: SearchHistoryItem) => (
        <span className="font-medium">{item.name}</span>
      )
    },
    {
      key: 'ssn',
      header: 'SSN',
      render: (item: SearchHistoryItem) => (
        <span className="font-mono text-sm text-[#6c757d]">{item.ssn}</span>
      )
    },
    {
      key: 'result',
      header: 'Result',
      sortable: true,
      render: (item: SearchHistoryItem) => (
        <Badge variant={item.result === 'clean' ? 'success' : 'danger'}>
          <span className="flex items-center gap-1">
            {item.result === 'clean' ? (
              <CheckCircle className="w-3 h-3" />
            ) : (
              <AlertTriangle className="w-3 h-3" />
            )}
            {item.result === 'clean' ? 'Clean' : 'Blacklisted'}
          </span>
        </Badge>
      )
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (item: SearchHistoryItem) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => handleViewDetails(item)}
          icon={<Eye className="w-4 h-4" />}
        >
          View
        </Button>
      )
    }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1e3a5f]">Search History</h1>
          <p className="text-[#6c757d] mt-1">
            View and export your past verification searches
          </p>
        </div>
        <Button
          variant="outline"
          icon={<Download className="w-4 h-4" />}
          onClick={handleExportCSV}
          disabled={filteredData.length === 0}
        >
          Export CSV
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Input
              placeholder="Search by name or SSN..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={<Search className="w-4 h-4" />}
            />
            <Select
              value={resultFilter}
              onChange={setResultFilter}
              options={[
                { value: 'all', label: 'All Results' },
                { value: 'clean', label: 'Clean Only' },
                { value: 'blacklisted', label: 'Blacklisted Only' }
              ]}
              placeholder="Filter by result"
            />
            <Select
              value={dateFilter}
              onChange={setDateFilter}
              options={[
                { value: 'all', label: 'All Time' },
                { value: '7days', label: 'Last 7 Days' },
                { value: '30days', label: 'Last 30 Days' },
                { value: '90days', label: 'Last 90 Days' }
              ]}
              placeholder="Filter by date"
            />
            <div className="flex items-center gap-2 text-sm text-[#6c757d]">
              <Filter className="w-4 h-4" />
              <span>{filteredData.length} results</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Verification Records</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {filteredData.length === 0 ? (
            <EmptyState
              icon="history"
              title="No search history"
              description="Your verification searches will appear here"
            />
          ) : (
            <Table
              data={filteredData}
              columns={columns}
              onSort={handleSort}
              sortKey={sortKey}
              sortDirection={sortDirection}
            />
          )}
        </CardContent>
      </Card>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-[#1e3a5f]">
              {searchHistory.length}
            </p>
            <p className="text-sm text-[#6c757d]">Total Searches</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-[#28a745]">
              {searchHistory.filter((s) => s.result === 'clean').length}
            </p>
            <p className="text-sm text-[#6c757d]">Clean Results</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-[#dc3545]">
              {searchHistory.filter((s) => s.result === 'blacklisted').length}
            </p>
            <p className="text-sm text-[#6c757d]">Flagged Results</p>
          </CardContent>
        </Card>
      </div>

      {/* Detail Modal */}
      <Modal
        isOpen={showDetailModal}
        onClose={() => setShowDetailModal(false)}
        title="Search Details"
      >
        {selectedItem && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  selectedItem.result === 'clean'
                    ? 'bg-[#28a745]/10'
                    : 'bg-[#dc3545]/10'
                }`}
              >
                {selectedItem.result === 'clean' ? (
                  <CheckCircle className="w-6 h-6 text-[#28a745]" />
                ) : (
                  <AlertTriangle className="w-6 h-6 text-[#dc3545]" />
                )}
              </div>
              <div>
                <h3 className="font-semibold text-[#1e3a5f]">
                  {selectedItem.name}
                </h3>
                <p className="text-sm text-[#6c757d]">SSN: {selectedItem.ssn}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="text-xs text-[#6c757d]">Date</p>
                <p className="font-medium text-[#1e3a5f]">
                  {formatDate(selectedItem.date)}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#6c757d]">Result</p>
                <Badge
                  variant={selectedItem.result === 'clean' ? 'success' : 'danger'}
                >
                  {selectedItem.result === 'clean' ? 'Clean' : 'Blacklisted'}
                </Badge>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowDetailModal(false)}
              >
                Close
              </Button>
              <Button
                variant="primary"
                className="flex-1"
                icon={<Download className="w-4 h-4" />}
              >
                Download Report
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
