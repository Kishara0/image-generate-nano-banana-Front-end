import React, { useState } from 'react';
import ImageGenerator from './components/ImageGenerator';
import ImageEditor from './components/ImageEditor';
import CaptionEditor from './components/CaptionEditor';
import PostPreview from './components/PostPreview';
import { Camera } from 'lucide-react';
import './App.css';

function App() {
  const [currentImagePath, setCurrentImagePath] = useState('');
  const [caption, setCaption] = useState('');
  const [platform, setPlatform] = useState('instagram');

  const handleImageGenerated = (imagePath, source) => {
    setCurrentImagePath(imagePath);
    setCaption(''); // Reset caption when new image is created
  };

  const handleImageEdited = (newImagePath) => {
    setCurrentImagePath(newImagePath);
    // Keep existing caption, user can regenerate if needed
  };

  const handleCaptionChange = (newCaption) => {
    setCaption(newCaption);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Camera className="text-blue-600" size={32} />
            <h1 className="text-3xl font-bold text-gray-900">Social Media Post Generator</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Creation & Editing */}
          <div className="space-y-8">
            <ImageGenerator onImageGenerated={handleImageGenerated} />
            <ImageEditor 
              currentImagePath={currentImagePath}
              onImageEdited={handleImageEdited}
            />
          </div>

          {/* Right Column - Caption & Preview */}
          <div className="space-y-8">
            <CaptionEditor 
              currentImagePath={currentImagePath}
              onCaptionChange={handleCaptionChange}
            />
            <PostPreview 
              currentImagePath={currentImagePath}
              caption={caption}
              platform={platform}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-gray-600">
          <p>Social Media Post Generator - Create engaging content with AI</p>
        </div>
      </footer>
    </div>
  );
}

export default App;