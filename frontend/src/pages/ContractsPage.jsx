import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';
import { HiMagnifyingGlass, HiOutlineTrash, HiEye, HiDocumentText } from 'react-icons/hi2';

const ContractsPage = () => {
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const navigate = useNavigate();

  const fetchContracts = async () => {
    try {
      const response = await api.get('/contracts', {
        params: { search, status: statusFilter }
      });
      setContracts(response.data.contracts || response.data || []);
    } catch (error) {
      toast.error('Failed to load contracts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchContracts();
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [search, statusFilter]);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this contract? This action cannot be undone.')) {
      try {
        await api.delete(`/contracts/${id}`);
        toast.success('Contract deleted');
        fetchContracts();
      } catch (error) {
        toast.error('Failed to delete contract');
      }
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      completed: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      analyzing: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      uploaded: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      failed: 'bg-red-500/10 text-red-400 border-red-500/20'
    };
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${styles[status] || styles.uploaded}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const getRiskBadge = (level) => {
    if (!level) return <span className="text-slate-500 text-sm">N/A</span>;
    const styles = {
      low: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      medium: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      high: 'bg-red-500/10 text-red-400 border-red-500/20'
    };
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${styles[level.toLowerCase()] || 'bg-slate-800'}`}>
        {level.charAt(0).toUpperCase() + level.slice(1)}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">My Contracts</h1>
          <p className="text-slate-400 mt-1">Manage and view all your analyzed documents.</p>
        </div>
        <Link to="/upload" className="btn-glow whitespace-nowrap">
          Upload Contract
        </Link>
      </div>

      <div className="glass-card p-4 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <HiMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by file name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900/50 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-primary-500 transition-colors"
          />
        </div>
        <div className="w-full md:w-64">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary-500 transition-colors appearance-none cursor-pointer"
          >
            <option value="">All Statuses</option>
            <option value="uploaded">Uploaded</option>
            <option value="analyzing">Analyzing</option>
            <option value="completed">Completed</option>
            <option value="failed">Failed</option>
          </select>
        </div>
      </div>

      <div className="glass-card overflow-hidden min-h-[400px]">
        {loading ? (
          <div className="flex justify-center items-center h-64">
             <div className="w-10 h-10 border-4 border-slate-700 border-t-primary-500 rounded-full animate-spin"></div>
          </div>
        ) : contracts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center p-6">
            <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
              <HiDocumentText className="w-8 h-8 text-slate-500" />
            </div>
            <h3 className="text-xl font-medium mb-2">No contracts found</h3>
            <p className="text-slate-400 mb-4 max-w-md">You haven't uploaded any contracts matching this criteria yet.</p>
            {search || statusFilter ? (
              <button onClick={() => { setSearch(''); setStatusFilter(''); }} className="text-primary-400 hover:text-primary-300">
                Clear Filters
              </button>
            ) : (
              <Link to="/upload" className="text-primary-400 hover:text-primary-300 font-medium">
                Upload your first contract
              </Link>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-900/80 text-slate-400 text-sm uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4 font-medium">File Name</th>
                  <th className="px-6 py-4 font-medium">Type</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Risk Level</th>
                  <th className="px-6 py-4 font-medium">Date</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {contracts.map((contract) => (
                  <tr 
                    key={contract.id} 
                    className="hover:bg-slate-800/40 transition-colors cursor-pointer group"
                    onClick={() => contract.status === 'completed' && navigate(`/analysis/${contract.id}`)}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-primary-900/30 transition-colors">
                          <HiDocumentText className="text-slate-400 group-hover:text-primary-400 w-5 h-5" />
                        </div>
                        <span className="font-medium text-slate-200 group-hover:text-white transition-colors truncate max-w-[250px]" title={contract.file_name}>
                          {contract.file_name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-300">{contract.contract_type || '-'}</td>
                    <td className="px-6 py-4">{getStatusBadge(contract.status)}</td>
                    <td className="px-6 py-4">{getRiskBadge(contract.risk_level)}</td>
                    <td className="px-6 py-4 text-slate-400 text-sm whitespace-nowrap">
                      {new Date(contract.uploaded_at || contract.created_at || Date.now()).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {contract.status === 'completed' && (
                          <button 
                            className="p-2 text-slate-400 hover:text-primary-400 hover:bg-primary-500/10 rounded-lg transition-colors"
                            onClick={(e) => { e.stopPropagation(); navigate(`/analysis/${contract.id}`); }}
                            title="View Analysis"
                          >
                            <HiEye className="w-5 h-5" />
                          </button>
                        )}
                        <button 
                          className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                          onClick={(e) => handleDelete(contract.id, e)}
                          title="Delete Contract"
                        >
                          <HiOutlineTrash className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContractsPage;
