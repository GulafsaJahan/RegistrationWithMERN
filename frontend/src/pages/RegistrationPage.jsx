import React from 'react';
import RegistrationForm from '../components/RegistrationForm';
import { useNavigate } from 'react-router-dom';

export default function RegisterPage() {
  const navigate = useNavigate();

  return (
    <div>
      <h2 className="text-center mt-4">User Registration</h2>
      <RegistrationForm onSuccess={() => navigate('/users')} />
    </div>
  );
}
