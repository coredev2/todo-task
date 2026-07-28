import { useState, type FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../api/authApi';
import { useAuth } from '../context/AuthContext';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import ClipboardCard from '../components/layout/ClipboardCard';
import { type ApiErrorResponse } from '../types/api.types';
import axios from 'axios';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [formError, setFormError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFieldErrors({});
    setIsLoading(true);

    try {
      const data = await registerUser({ name, email, password });
      login(data.token, data.user);
      navigate('/dashboard');
    } catch (err) {
      if (axios.isAxiosError<ApiErrorResponse>(err)) {
        if (err.response?.data.errors) {
          setFieldErrors(err.response.data.errors);
        } else {
          setFormError(err.response?.data.message || 'Registration failed');
        }
      } else {
        setFormError('Something went wrong. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <ClipboardCard eyebrow="Manifest / New Entry" title="Create account">
        {formError && (
          <div className="mb-4 px-3 py-2.5 bg-priority-high/10 border-l-2 border-priority-high font-mono text-xs text-priority-high">
            {formError}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <Input
            id="name"
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={fieldErrors.name?.[0]}
            required
          />
          <Input
            id="email"
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={fieldErrors.email?.[0]}
            required
          />
          <Input
            id="password"
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={fieldErrors.password?.[0]}
            required
          />
          <Button type="submit" isLoading={isLoading} className="w-full mt-3">
            Register
          </Button>
        </form>

        <p className="mt-6 font-mono text-xs text-ink-muted">
          Already have an account?{' '}
          <Link to="/login" className="text-accent hover:underline">
            Log in
          </Link>
        </p>
      </ClipboardCard>
    </div>
  );
};

export default RegisterPage;