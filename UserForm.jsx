import { useState } from 'react';

function UserForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({ firstName: '', lastName: '', email: '' });
    setSubmitted(false);
  };

  return (
    <div className="demo-section">
      <h2>useState: User Form</h2>
      {!submitted ? (
        <form onSubmit={handleSubmit} className="form">
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleChange}
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
          <button type="submit">Submit</button>
        </form>
      ) : (
        <div className="result">
          <p><strong>Submitted:</strong></p>
          <p>{formData.firstName} {formData.lastName}</p>
          <p>{formData.email}</p>
          <button onClick={handleReset}>Reset Form</button>
        </div>
      )}
    </div>
  );
}

export default UserForm;

