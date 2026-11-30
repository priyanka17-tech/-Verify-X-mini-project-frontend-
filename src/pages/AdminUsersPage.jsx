import { useState } from 'react';
import { Search, Shield, Users } from 'lucide-react';
import PortalLayout from '../layouts/PortalLayout';
import { useAuth } from '../context/AuthContext';
import { useDocuments } from '../context/DocumentContext';

export default function AdminUsersPage() {
  const { users, toggleUserStatus } = useAuth();
  const { documents } = useDocuments();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');

  const filtered = users.filter((u) => {
    const q = search.toLowerCase();
    const matchesSearch =
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.institutionId.toLowerCase().includes(q) ||
      u.department.toLowerCase().includes(q);
    const matchesRole = roleFilter === 'All' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const getDocCount = (userId) => documents.filter((d) => d.ownerId === userId).length;

  return (
    <PortalLayout title="User Management">
      <div className="page-header">
        <div>
          <h2 className="page-heading">User Management</h2>
          <p className="page-subheading">
            View registered students, employees, and administrators in the VerifyX portal.
          </p>
        </div>
      </div>

      <div className="card">
        <div className="filter-toolbar">
          <div className="search-box">
            <Search size={16} />
            <input
              type="text"
              className="form-input"
              placeholder="Search by name, email, ID, or department..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="form-select"
            style={{ width: 'auto', minWidth: '160px' }}
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="All">All Roles</option>
            <option value="student">Student</option>
            <option value="employee">Employee</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Institution ID</th>
                <th>Department</th>
                <th>Documents</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>{user.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{user.email}</div>
                  </td>
                  <td style={{ textTransform: 'capitalize', fontWeight: 500 }}>{user.role}</td>
                  <td className="mono-text">{user.institutionId}</td>
                  <td>{user.department}</td>
                  <td>{getDocCount(user.id)}</td>
                  <td>
                    <span
                      className={`status-badge ${
                        user.status === 'Active' ? 'status-approved' : 'status-rejected'
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td>
                    {user.role === 'admin' ? (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          fontSize: '0.8rem',
                          color: 'var(--text-muted)',
                        }}
                      >
                        <Shield size={14} /> Protected
                      </span>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => toggleUserStatus(user.id)}
                      >
                        {user.status === 'Active' ? 'Suspend' : 'Activate'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-state">
                      <Users size={32} />
                      <p>No users found matching your query.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </PortalLayout>
  );
}
