
import React, { useState } from 'react';
import { X } from 'lucide-react';

interface AddDeviceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (deviceId: string) => void;
  existingDeviceIds: string[];
}

export const AddDeviceModal: React.FC<AddDeviceModalProps> = ({ isOpen, onClose, onSave, existingDeviceIds }) => {
  const [deviceId, setDeviceId] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSave = () => {
    const sanitizedId = deviceId.trim().toLowerCase().replace(/\s+/g, '_');
    
    if (!sanitizedId) {
      setError('Device ID cannot be empty.');
      return;
    }
    if (!/^[a-z0-9_]+$/.test(sanitizedId)) {
      setError('ID can only contain letters, numbers, and underscores.');
      return;
    }
    if (existingDeviceIds.includes(sanitizedId)) {
      setError('This Device ID already exists.');
      return;
    }
    
    onSave(sanitizedId);
    setDeviceId('');
    setError('');
    onClose();
  };

  const handleClose = () => {
      setDeviceId('');
      setError('');
      onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50" role="dialog" aria-modal="true" onClick={handleClose}>
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-2xl w-full max-w-md m-4 transform animate-slide-in" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-cyan-300">Add New Device</h2>
          <button onClick={handleClose} className="text-gray-400 hover:text-white transition-colors" aria-label="Close modal">
            <X size={24} />
          </button>
        </div>
        <p className="text-sm text-gray-400 mb-4">
          Create a unique ID for your new device (e.g., <code className="bg-gray-900 px-1 py-0.5 rounded">living_room_lamp</code>). 
          This ID will be used in the database.
        </p>
        <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
          <label htmlFor="deviceId" className="block text-sm font-medium text-gray-300 mb-1">
            Device ID
          </label>
          <input
            id="deviceId"
            type="text"
            value={deviceId}
            onChange={(e) => {
              setDeviceId(e.target.value);
              if (error) setError('');
            }}
            className="w-full bg-gray-900/50 border border-gray-600 rounded-md p-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
            placeholder="e.g., office_fan"
            autoFocus
          />
          {error && <p className="text-red-400 text-xs mt-2">{error}</p>}
        
          <div className="flex justify-end gap-4 mt-6">
            <button
              type="button"
              onClick={handleClose}
              className="py-2 px-4 bg-gray-600 hover:bg-gray-500 rounded-lg text-white font-bold transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="py-2 px-4 bg-cyan-600 hover:bg-cyan-500 rounded-lg text-white font-bold transition"
            >
              Save Device
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
