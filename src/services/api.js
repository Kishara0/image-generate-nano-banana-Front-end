import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

export const imageAPI = {
  generateImage: async (prompt, style = 'realistic') => {
    const response = await api.post('/images/generate', { prompt, style });
    return response.data;
  },

  uploadImage: async (file) => {
    const formData = new FormData();
    formData.append('image', file);
    const response = await api.post('/images/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  editImage: async (imagePath, editPrompt) => {
    const response = await api.post('/images/edit', {
      image_path: imagePath,
      edit_prompt: editPrompt
    });
    return response.data;
  },

  resizeImage: async (imagePath, platform) => {
    const response = await api.post('/images/resize', {
      image_path: imagePath,
      platform
    });
    return response.data;
  },

  getImageUrl: (imagePathOrUrl) => {
    if (!imagePathOrUrl) return '';

    // If backend already gave a full or relative URL path like "/api/images/download/..."
    if (imagePathOrUrl.startsWith('http')) return imagePathOrUrl;
    if (imagePathOrUrl.startsWith('/')) {
      const base = API_BASE_URL.replace(/\/api$/, '');
      return `${base}${imagePathOrUrl}`;
    }

    // Normalize slashes coming from Windows paths
    const normalized = imagePathOrUrl.replaceAll('\\', '/');
    const parts = normalized.split('/');

    // If "generated/foo.jpg" or "uploads/bar.png"
    if (parts.length === 2 && (parts[0] === 'generated' || parts[0] === 'uploads')) {
      const [folder, file] = parts;
      return `${API_BASE_URL}/images/download/${folder}/${encodeURIComponent(file)}`;
    }

    // Legacy: only filename
    const filename = parts.pop();
    return `${API_BASE_URL}/images/download/${encodeURIComponent(filename)}`;
  }
};

export const captionAPI = {
  generateCaption: async (imagePath, platform = 'general', tone = 'engaging') => {
    const response = await api.post('/captions/generate', {
      image_path: imagePath,
      platform,
      tone
    });
    return response.data;
  },

  regenerateCaption: async (imagePath, platform, tone, customPrompt = '') => {
    const response = await api.post('/captions/regenerate', {
      image_path: imagePath,
      platform,
      tone,
      custom_prompt: customPrompt
    });
    return response.data;
  }
};

export default api;
