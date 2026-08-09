import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { HiDocumentText, HiCheckCircle, HiExclamationTriangle, HiShieldCheck, HiArrowRight } from 'react-icons/hi2';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const DashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/dashboard/stats');
        setStats(response.data.stats || response.data);
      } catch (error) {
        console.error('Failed to load stats', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="w-10 h-10 border-4 border-slate-700 border-t-primary-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Fallback data structure if API fails or returns empty
  const data = stats || {
    total_contracts: 0,
    completed_analyses: 0,
    risk_distribution: { low: 0, medium: 0, high: 0 },
    contract_types: {},
    recent_contracts: []
  };

  const lowRisk = data.risk_distribution?.low || 0;
  const mediumRisk = data.risk_distribution?.medium || 0;
  const highRisk = data.risk_distribution?.high || 0;

  const barData = [
    { name: 'Low', value: lowRisk, fill: '#10b981' },
    { name: 'Medium', value: mediumRisk, fill: '#f59e0b' },
    { name: 'High', value: highRisk, fill: '#ef4444' }
  ];

  const pieData = Object.keys(data.contract_types || {}).length > 0
    ? Object.entries(data.contract_types).map(([name, value]) => ({ name, value }))
    : [
        { name: 'NDA', value: 1 },
        { name: 'Employment', value: 1 },
      ];
  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#14b8a6', '#f59e0b'];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'analyzing': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'failed': return 'bg-red-500/10 text-red-400 border-red-500/20';
      default: return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    }
  };

  const getRiskColor = (level) => {
    if (!level) return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    switch (level.toLowerCase()) {
      case 'low': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'medium': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'high': return 'bg-red-500/10 text-red-400 border-red-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {user?.full_name?.split(' ')[0] || 'User'}!</h1>
          <p className="text-slate-400 mt-1">Here's an overview of your contract analysis</p>
        </div>
        <Link to="/upload" className="btn-glow whitespace-nowrap">
          + Upload New Contract
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-6 border-l-4 border-l-primary-500 hover:-translate-y-1 transition-transform">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-sm font-medium mb-1">Total Contracts</p>
              <h3 className="text-3xl font-bold text-white">{data.total_contracts}</h3>
            </div>
            <div className="p-3 bg-primary-500/10 rounded-lg">
              <HiDocumentText className="w-6 h-6 text-primary-400" />
            </div>
          </div>
        </div>
        
        <div className="glass-card p-6 border-l-4 border-l-emerald-500 hover:-translate-y-1 transition-transform">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-sm font-medium mb-1">Completed Analyses</p>
              <h3 className="text-3xl font-bold text-white">{data.completed_analyses}</h3>
            </div>
            <div className="p-3 bg-emerald-500/10 rounded-lg">
              <HiCheckCircle className="w-6 h-6 text-emerald-400" />
            </div>
          </div>
        </div>

        <div className="glass-card p-6 border-l-4 border-l-red-500 hover:-translate-y-1 transition-transform">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-sm font-medium mb-1">High Risk</p>
              <h3 className="text-3xl font-bold text-white">{highRisk}</h3>
            </div>
            <div className="p-3 bg-red-500/10 rounded-lg">
              <HiExclamationTriangle className="w-6 h-6 text-red-400" />
            </div>
          </div>
        </div>

        <div className="glass-card p-6 border-l-4 border-l-emerald-400 hover:-translate-y-1 transition-transform">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-sm font-medium mb-1">Low Risk</p>
              <h3 className="text-3xl font-bold text-white">{lowRisk}</h3>
            </div>
            <div className="p-3 bg-emerald-400/10 rounded-lg">
              <HiShieldCheck className="w-6 h-6 text-emerald-400" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold mb-6">Risk Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" tick={{fill: '#94a3b8'}} axisLine={false} />
                <YAxis stroke="#94a3b8" tick={{fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                  itemStyle={{ color: '#f8fafc' }}
                  cursor={{fill: '#334155', opacity: 0.4}}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={50} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold mb-6">Contract Types</h3>
          <div className="h-64 flex items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="p-6 border-b border-slate-700/50 flex justify-between items-center">
          <h3 className="text-lg font-semibold">Recent Contracts</h3>
          <Link to="/contracts" className="text-sm text-primary-400 hover:text-primary-300 font-medium">
            View All
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-900/50 text-slate-400 text-sm">
              <tr>
                <th className="px-6 py-4 font-medium">File Name</th>
                <th className="px-6 py-4 font-medium">Type</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Risk Level</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {data.recent_contracts && data.recent_contracts.length > 0 ? (
                data.recent_contracts.map((contract) => (
                  <tr key={contract.id} className="hover:bg-slate-800/30 transition-colors group cursor-pointer" onClick={() => navigate(`/analysis/${contract.id}`)}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <HiDocumentText className="text-slate-400 w-5 h-5" />
                        <span className="font-medium text-slate-200 group-hover:text-primary-400 transition-colors truncate max-w-[200px]">{contract.file_name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-300">{contract.contract_type || 'Unknown'}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(contract.status)}`}>
                        {contract.status.charAt(0).toUpperCase() + contract.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getRiskColor(contract.risk_level)}`}>
                        {contract.risk_level ? contract.risk_level.charAt(0).toUpperCase() + contract.risk_level.slice(1) : 'N/A'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-400 text-sm">
                      {new Date(contract.uploaded_at || contract.created_at || Date.now()).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-white bg-slate-800 hover:bg-primary-600 p-2 rounded-lg transition-all">
                        <HiArrowRight className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                    No contracts found. Upload your first contract to get started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
