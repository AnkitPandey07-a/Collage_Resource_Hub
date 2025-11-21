import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { Check, X, Eye } from 'lucide-react';
import toast from 'react-hot-toast';

const Admin = () => {
  const [pendingResources, setPendingResources] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPendingResources();
  }, []);

  const fetchPendingResources = async () => {
    try {
      const response = await api.getPendingResources();
      setPendingResources(response.data);
    } catch (error) {
      toast.error('Failed to fetch pending resources');
    }
    setLoading(false);
  };

  const handleApprove = async (resourceId) => {
    try {
      await api.approveResource(resourceId);
      toast.success('Resource approved successfully!');
      fetchPendingResources();
    } catch (error) {
      toast.error('Failed to approve resource');
    }
  };

  const handleReject = async (resourceId) => {
    try {
      // Add reject API call here
      toast.success('Resource rejected');
      fetchPendingResources();
    } catch (error) {
      toast.error('Failed to reject resource');
    }
  };

  if (loading) return <div className="flex justify-center p-8">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold">Pending Resource Approvals</h2>
          <p className="text-gray-600">Review and moderate uploaded resources</p>
        </div>
        
        <div className="divide-y">
          {pendingResources.length === 0 ? (
            <div className="p-6 text-center text-gray-500">
              No pending resources to review
            </div>
          ) : (
            pendingResources.map(resource => (
              <div key={resource._id} className="p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2">{resource.title}</h3>
                    <p className="text-gray-600 mb-3">{resource.description}</p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Category:</span>
                        <span className="ml-1 bg-blue-100 text-blue-800 px-2 py-1 rounded">
                          {resource.category}
                        </span>
                      </div>
                      <div>
                        <span className="font-medium">Type:</span>
                        <span className="ml-1">{resource.type}</span>
                      </div>
                      <div>
                        <span className="font-medium">Subject:</span>
                        <span className="ml-1">{resource.subject || 'N/A'}</span>
                      </div>
                      <div>
                        <span className="font-medium">Uploaded by:</span>
                        <span className="ml-1">{resource.uploadedBy.name}</span>
                      </div>
                    </div>
                    
                    {resource.type === 'file' && (
                      <div className="mt-3 text-sm text-gray-500">
                        <span className="font-medium">File:</span>
                        <span className="ml-1">{resource.fileName}</span>
                        <span className="ml-2">({(resource.fileSize / 1024 / 1024).toFixed(2)} MB)</span>
                      </div>
                    )}
                    
                    {resource.type === 'link' && (
                      <div className="mt-3 text-sm text-gray-500">
                        <span className="font-medium">Link:</span>
                        <a href={resource.link} target="_blank" rel="noopener noreferrer" 
                           className="ml-1 text-blue-600 hover:underline">
                          {resource.link}
                        </a>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex space-x-2 ml-4">
                    {resource.type === 'file' && (
                      <button
                        onClick={() => window.open(`http://localhost:5000${resource.fileUrl}`, '_blank')}
                        className="bg-gray-100 text-gray-700 p-2 rounded hover:bg-gray-200"
                        title="Preview"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                    )}
                    <button
                      onClick={() => handleApprove(resource._id)}
                      className="bg-green-100 text-green-700 p-2 rounded hover:bg-green-200"
                      title="Approve"
                    >
                      <Check className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleReject(resource._id)}
                      className="bg-red-100 text-red-700 p-2 rounded hover:bg-red-200"
                      title="Reject"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;