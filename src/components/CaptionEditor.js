import React, { useState, useEffect } from 'react';
import { MessageSquare, RefreshCw, Loader } from 'lucide-react';
import { captionAPI } from '../services/api';

const CaptionEditor = ({ currentImagePath, onCaptionChange }) => {
  const [caption, setCaption] = useState('');
  const [platform, setPlatform] = useState('instagram');
  const [tone, setTone] = useState('engaging');
  const [customPrompt, setCustomPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (currentImagePath) {
      generateInitialCaption();
    }
  }, [currentImagePath]);

  const generateInitialCaption = async () => {
    setLoading(true);
    setError('');

    try {
      const result = await captionAPI.generateCaption(currentImagePath, platform, tone);
      setCaption(result.caption);
      onCaptionChange(result.caption);
    } catch (err) {
      setError('Failed to generate caption');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRegenerateCaption = async () => {
    setLoading(true);
    setError('');

    try {
      const result = await captionAPI.regenerateCaption(
        currentImagePath, 
        platform, 
        tone, 
        customPrompt
      );
      setCaption(result.caption);
      onCaptionChange(result.caption);
    } catch (err) {
      setError('Failed to regenerate caption');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCaptionEdit = (newCaption) => {
    setCaption(newCaption);
    onCaptionChange(newCaption);
  };

  if (!currentImagePath) {
    return (
      <div className="bg-gray-100 rounded-lg p-8 text-center">
        <p className="text-gray-500">Generate or upload an image to create captions</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">Caption Editor</h2>
      
      {/* Caption Generation Controls */}
      <div className="space-y-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Platform
            </label>
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="instagram">Instagram</option>
              <option value="facebook">Facebook</option>
              <option value="twitter">Twitter</option>
              <option value="linkedin">LinkedIn</option>
              <option value="general">General</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tone
            </label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="engaging">Engaging</option>
              <option value="professional">Professional</option>
              <option value="casual">Casual</option>
              <option value="funny">Funny</option>
              <option value="inspirational">Inspirational</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Custom Instructions (Optional)
          </label>
          <input
            type="text"
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="Add specific requirements for the caption..."
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          onClick={handleRegenerateCaption}
          disabled={loading}
          className="w-full bg-purple-600 text-white py-3 px-4 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? <Loader className="animate-spin" size={20} /> : <RefreshCw size={20} />}
          {loading ? 'Generating...' : 'Generate New Caption'}
        </button>
      </div>

      {/* Caption Editor */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Caption
        </label>
        <textarea
          value={caption}
          onChange={(e) => handleCaptionEdit(e.target.value)}
          placeholder="Your caption will appear here..."
          className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows="6"
        />
        <div className="mt-2 text-sm text-gray-500">
          {caption.length} characters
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

export default CaptionEditor;