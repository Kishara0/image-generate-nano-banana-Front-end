import React, { useState } from 'react';
import { Edit3, RotateCcw, Loader } from 'lucide-react';
import { imageAPI } from '../services/api';

const ImageEditor = ({ currentImagePath, onImageEdited }) => {
  const [editPrompt, setEditPrompt] = useState('');
  const [platform, setPlatform] = useState('instagram');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleEditImage = async () => {
    if (!editPrompt.trim()) {
      setError('Please enter editing instructions');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await imageAPI.editImage(currentImagePath, editPrompt);
      onImageEdited(result.image_path);
      setEditPrompt('');
    } catch (err) {
      setError('Failed to edit image');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleResizeImage = async () => {
    setLoading(true);
    setError('');

    try {
      const result = await imageAPI.resizeImage(currentImagePath, platform);
      onImageEdited(result.image_path);
    } catch (err) {
      setError('Failed to resize image');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!currentImagePath) {
    return (
      <div className="bg-gray-100 rounded-lg p-8 text-center">
        <p className="text-gray-500">Generate or upload an image to start editing</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">Edit Image</h2>
      
      {/* Current Image Preview */}
      <div className="mb-6">
        <img
          src={imageAPI.getImageUrl(currentImagePath)}
          alt="Current"
          className="max-w-full h-64 object-contain mx-auto rounded-lg"
        />
      </div>

      {/* Edit Controls */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Edit Instructions
          </label>
          <textarea
            value={editPrompt}
            onChange={(e) => setEditPrompt(e.target.value)}
            placeholder="Describe how you want to modify the image..."
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows="3"
          />
        </div>

        <button
          onClick={handleEditImage}
          disabled={loading || !editPrompt.trim()}
          className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? <Loader className="animate-spin" size={20} /> : <Edit3 size={20} />}
          {loading ? 'Editing...' : 'Apply Edits'}
        </button>

        {/* Platform Resize */}
        <div className="border-t pt-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Resize for Platform
          </label>
          <div className="flex gap-2">
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="instagram">Instagram (1080x1080)</option>
              <option value="facebook">Facebook (1200x630)</option>
              <option value="twitter">Twitter (1200x675)</option>
              <option value="linkedin">LinkedIn (1200x627)</option>
            </select>
            
            <button
              onClick={handleResizeImage}
              disabled={loading}
              className="bg-purple-600 text-white py-3 px-4 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? <Loader className="animate-spin" size={20} /> : <RotateCcw size={20} />}
              Resize
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}
    </div>
  );
};

export default ImageEditor;