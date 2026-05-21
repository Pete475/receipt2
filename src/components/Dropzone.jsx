import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

// Fixed: Capitalized name & added the prop from ReceiptZone
function MyDropzone({ onDrop: onReceiptsDropped }) {
  
  const onDrop = useCallback((acceptedFiles) => {
    // Standard mock data parsing so your front end has things to show
    const processedReceipts = acceptedFiles.map((file, idx) => ({
        id: `receipt-${Date.now()}-${idx}`,
        description: file.name.replace(/\.[^/.]+$/, ""), 
        amount: (Math.random() * 80 + 10).toFixed(2) 
    }));

    // Sends the data back up to ReceiptZone
    onReceiptsDropped(processedReceipts);
  }, [onReceiptsDropped]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  return (
    // Fixed: Added simple styles so you can see where to drop files
    <div {...getRootProps()} style={{
      border: '2px dashed #cccccc',
      padding: '40px',
      borderRadius: '8px',
      textAlign: 'center',
      backgroundColor: isDragActive ? '#e6f7ff' : '#fafafa',
      cursor: 'pointer',
      marginBottom: '20px'
    }}>
      <input {...getInputProps()} />
      {isDragActive ? (
        <p>Drop your files here...</p>
      ) : (
        <p>Drag and drop some files here, or click to select files</p>
      )}
    </div>
  );
}

export default MyDropzone;