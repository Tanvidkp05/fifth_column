import React from 'react';
import '../../assets/css/AdminUsers.css';

const AddAdmin = ({ onClose}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted');
    onClose();
  };

  const handleFileChange = (e, fieldName) => {
    const file = e.target.files[0];
    if (file) {
      console.log(`Selected ${fieldName}:`, file.name);
    }
  };

  const handleCloseClick = (e) => {
    e.stopPropagation(); 
    onClose();
  };

  return (
    <div className="modal-backdrop-1" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <span className="close-btn" onClick={handleCloseClick}>×</span>

        <h3>Add Admin</h3>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">First Name</label>
              <input 
                type="text" 
                id="firstName" 
                placeholder="Enter first name" 
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="lastName">Last Name</label>
              <input 
                type="text" 
                id="lastName" 
                placeholder="Enter last name" 
                required 
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="mobileNumber">Email</label>
            <input 
              type="email" 
              id="email" 
              placeholder="Enter email" 
              pattern="}" 
              required 
            />
            <small className="hint">valid email format eg abc@gmail.com</small>
          </div>

          <div className="form-group">
            <label htmlFor="mobileNumber">Password</label>
            <input 
              type="password" 
              id="password" 
              placeholder="Enter password" 
              required 
            />
            <small className="hint">At least 8 characters, including uppercase, lowercase, number, and special character</small>
          </div>

          <div className="form-group">
            <label htmlFor="mobileNumber">Mobile Number</label>
            <input 
              type="tel" 
              id="mobileNumber" 
              placeholder="Enter mobile number" 
              pattern="[0-9]{10}" 
              required 
            />
            <small className="hint">10-digit number without spaces or special characters</small>
          </div>

          <div className="form-group file-upload-group">
            <label htmlFor="profilePicture">Profile Picture</label>
            <div className="file-upload-wrapper">
              <input 
                type="file" 
                id="profilePicture" 
                accept="image/*"
                onChange={(e) => handleFileChange(e, 'profile picture')}
              />
              <label htmlFor="profilePicture" className="file-upload-label">
                <span className="file-upload-text">Choose profile picture</span>
                <span className="file-upload-btn">Browse</span>
              </label>
              <small className="hint">Accepted formats: JPG, PNG, GIF (Max 5MB)</small>
            </div>
          </div>

          <div className="form-group file-upload-group">
            <label htmlFor="pdfFile">PDF Document</label>
            <div className="file-upload-wrapper">
              <input 
                type="file" 
                id="pdfFile" 
                accept=".pdf"
                onChange={(e) => handleFileChange(e, 'PDF')}
              />
              <label htmlFor="pdfFile" className="file-upload-label">
                <span className="file-upload-text">Choose PDF file</span>
                <span className="file-upload-btn">Browse</span>
              </label>
              <small className="hint">PDF files only (Max 10MB)</small>
            </div>
          </div>

          <div className="actions">
            <button type="submit">Save</button>
            <button type="button" onClick={handleCloseClick}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddAdmin;