import React, { useState } from 'react';
import axios from 'axios';

function PhotoUploader() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [publicUrl, setPublicUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append('file', selectedFile);

    setLoading(true);
    try {
      const response = await axios.post('/api/photos/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setPublicUrl(response.data);
    } catch (error) {
      console.error('Ошибка загрузки:', error);
      alert('Не удалось загрузить фото');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: 'auto' }}>
      <h2>Загрузка фото</h2>
      <input type="file" accept="image/*" onChange={handleFileChange} />
      {previewUrl && (
        <div style={{ marginTop: '10px' }}>
          <img src={previewUrl} alt="Предпросмотр" style={{ maxWidth: '100%' }} />
        </div>
      )}
      <button onClick={handleUpload} disabled={loading || !selectedFile} style={{ marginTop: '10px' }}>
        {loading ? 'Загрузка...' : 'Загрузить'}
      </button>
      {publicUrl && (
        <div style={{ marginTop: '20px' }}>
          <p>Публичная ссылка:</p>
          <a href={publicUrl} target="_blank" rel="noopener noreferrer">{publicUrl}</a>
        </div>
      )}
    </div>
  );
}

export default PhotoUploader;