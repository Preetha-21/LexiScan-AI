import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { HiUsers, HiDocumentText, HiChartPie, HiShieldExclamation } from 'react-icons/hi2';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AdminPage = () => {
  const { isAdmin } = useAuth();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAdmin) return;
    
    const fetchAdminData = async () => {
      try {
        const [statsRes, usersRes] = await Promise.all([
          api.get('/dashboard/admin/stats'),
          api.get('/dashboard/admin/users')
        ]);
        setStats(statsRes.data.stats || statsRes.data);
        setUsers(usersRes.data.users || usersRes.data || []);
      } catch (error) {
        console.error('Failed to fetch admin data', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchAdminData();
  }, [isAdmin]);

  if (!isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="w-10 h-10 border-4 border-slate-700 border-t-purple-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  const s = stats || { total_users: 0, total_contracts: 0, total_analyses: 0, risk_distribution: { low: 0, medium: 0, high: 0 } };
  const highRiskCount = s.risk_distribution?.high || s.high_risk_contracts || 0;
  
  const barData = [
    { name: 'Jan', count: 12 }, { name: 'Feb', count: 19 },
    { name: 'Mar', count: 15 }, { name: 'Apr', count: 22 },
    { name: 'May', count: 28 }, { name: 'Jun', count: 35 }
  ];

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold gradient-text">System Administration</h1>
        <p className="text-slate-400 mt-1">Platform overview and user management.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-6 border-l-4 border-l-purple-500">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-sm font-medium mb-1">Total Users</p>
              <h3 className="text-3xl font-bold text-white">{s.total_users}</h3>
            </div>
            <div className="p-3 bg-purple-500/10 rounded-lg">
              <HiUsers className="w-6 h-6 text-purple-400" />
            </div>
          </div>
        </div>
        
        <div className="glass-card p-6 border-l-4 border-l-blue-500">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-sm font-medium mb-1">Total Contracts</p>
              <h3 className="text-3xl font-bold text-white">{s.total_contracts}</h3>
            </div>
            <div className="p-3 bg-blue-500/10 rounded-lg">
              <HiDocumentText className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="glass-card p-6 border-l-4 border-l-emerald-500">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-sm font-medium mb-1">Analyses Completed</p>
              <h3 className="text-3xl font-bold text-white">{s.total_analyses}</h3>
            </div>
            <div className="p-3 bg-emerald-500/10 rounded-lg">
              <HiChartPie className="w-6 h-6 text-emerald-400" />
            </div>
          </div>
        </div>

        <div className="glass-card p-6 border-l-4 border-l-red-500">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-sm font-medium mb-1">High Risk Detected</p>
              <h3 className="text-3xl font-bold text-white">{highRiskCount}</h3>
            </div>
            <div className="p-3 bg-red-500/10 rounded-lg">
              <HiShieldExclamation className="w-6 h-6 text-red-400" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card overflow-hidden">
          <div className="p-6 border-b border-slate-700/50">
            <h3 className="text-lg font-semibold">User Management</h3>
          </div>
          <div className="overflow-x-auto max-h-[400px]">
            <table className="w-full text-left">
              <thead className="bg-slate-900/80 text-slate-400 text-sm sticky top-0">
                <tr>
                  <th className="px-6 py-4 font-medium">Name / Email</th>
                  <th className="px-6 py-4 font-medium">Role</th>
                  <th className="px-6 py-4 font-medium">Contracts</th>
                  <th className="px-6 py-4 font-medium">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {users.map(u => (
                  <tr key={u.id} className="hover:bg-slate-800/30">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-slate-200">{u.full_name}</p>
                        <p className="text-xs text-slate-500">{u.email}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs border ${u.role === 'admin' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' : 'bg-slate-800 text-slate-400 border-slate-700'}`}>
                        {u.role ? u.role.toUpperCase() : 'USER'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-300">{u.contract_count ?? u.contracts_count ?? 0}</td>
                    <td className="px-6 py-4 text-sm text-slate-400">{new Date(u.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold mb-6">Activity Trend</h3>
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
                <Bar dataKey="count" fill="#a855f7" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
