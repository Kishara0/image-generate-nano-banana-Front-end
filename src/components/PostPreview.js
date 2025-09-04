import React from 'react';
import { Download, Share2, Copy } from 'lucide-react';
import { imageAPI } from '../services/api';

const PostPreview = ({ currentImagePath, caption, platform }) => {
  const handleDownloadImage = () => {
    if (currentImagePath) {
      const link = document.createElement('a');
      link.href = imageAPI.getImageUrl(currentImagePath);
      link.download = `social-media-post-${Date.now()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(caption);
      alert('Caption copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy caption:', err);
    }
  };

  const getPlatformDimensions = () => {
    const dimensions = {
      instagram: '1:1 (Square)',
      facebook: '1.91:1 (Landscape)',
      twitter: '16:9 (Landscape)',
      linkedin: '1.91:1 (Landscape)',
    };
    return dimensions[platform] || 'Custom';
  };

  if (!currentImagePath) {
    return (
      <div className="bg-gray-100 rounded-lg p-8 text-center">
        <p className="text-gray-500">Your post preview will appear here</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">Post Preview</h2>
      
      {/* Platform Info */}
      <div className="mb-4 p-3 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600">
          <span className="font-medium">Platform:</span> {platform.charAt(0).toUpperCase() + platform.slice(1)} 
          <span className="ml-4 font-medium">Aspect Ratio:</span> {getPlatformDimensions()}
        </p>
      </div>

      {/* Image Preview */}
      <div className="mb-6">
        <img
          src={imageAPI.getImageUrl(currentImagePath)}
          alt="Post preview"
          className="w-full max-h-96 object-contain rounded-lg border"
        />
      </div>

      {/* Caption Preview */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Caption</h3>
        <div className="p-4 bg-gray-50 rounded-lg border">
          <p className="whitespace-pre-wrap text-gray-800">
            {caption || 'No caption generated yet'}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <button
          onClick={handleDownloadImage}
          className="bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
        >
          <Download size={20} />
          Download Image
        </button>
        
        <button
          onClick={handleCopyCaption}
          disabled={!caption}
          className="bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Copy size={20} />
          Copy Caption
        </button>
        
        <button
          onClick={() => {
            if (navigator.share && caption && currentImagePath) {
              navigator.share({
                title: 'Social Media Post',
                text: caption,
                url: imageAPI.getImageUrl(currentImagePath)
              });
            }
          }}
          className="bg-purple-600 text-white py-3 px-4 rounded-lg hover:bg-purple-700 flex items-center justify-center gap-2"
        >
          <Share2 size={20} />
          Share
        </button>
      </div>
    </div>
  );
};

export default PostPreview;