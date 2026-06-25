import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Input from '../components/Common/Input';
import Button from '../components/Common/Button';
import { FolderKanban, Lock, Mail, User } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const validate = () => {
    const tempErrors = {};
    if (!name.trim()) {
      tempErrors.name = 'Full name is required';
    } else if (name.trim().length < 3) {
      tempErrors.name = 'Name must be at least 3 characters long';
    }

    if (!email) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      tempErrors.password = 'Password is required';
    } else if (password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters long';
    }

    if (password !== confirmPassword) {
      tempErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    const result = await register(name, email, password);
    setLoading(false);

    if (result.success) {
      showToast('Registration successful! Welcome to Kently.', 'success');
      navigate('/dashboard');
    } else {
      showToast(result.error || 'Registration failed. Try a different email.', 'error');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="glass max-w-md w-full space-y-8 p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-2xl relative animate-[slideIn_0.2s_ease-out]">
        {/* Top Decorative Banner */}
        <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 rounded-t-3xl" />

        {/* Branding */}
        <div className="text-center">
          <div className="mx-auto h-12 w-12 rounded-2xl bg-emerald-500/10 dark:bg-emerald-500/5 flex items-center justify-center text-emerald-600 dark:text-emerald-500 mb-4">
            <FolderKanban className="w-7 h-7" />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-850 dark:text-white tracking-tight">
            Register Account
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Create an account to track your school projects
          </p>
        </div>

        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className="relative">
            <User className="absolute left-4 top-[38px] w-4.5 h-4.5 text-slate-400 dark:text-slate-500" />
            <Input
              label="Full Name"
              type="text"
              placeholder="Alex Mercer"
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={errors.name}
              className="pl-8"
              required
            />
          </div>

          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-4 top-[38px] w-4.5 h-4.5 text-slate-400 dark:text-slate-500" />
            <Input
              label="Email Address"
              type="email"
              placeholder="alex@school.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              className="pl-8"
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-4 top-[38px] w-4.5 h-4.5 text-slate-400 dark:text-slate-500" />
            <Input
              label="Password"
              type="password"
              placeholder="Min. 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              className="pl-8"
              required
            />
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <Lock className="absolute left-4 top-[38px] w-4.5 h-4.5 text-slate-400 dark:text-slate-500" />
            <Input
              label="Confirm Password"
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              error={errors.confirmPassword}
              className="pl-8"
              required
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full py-3 mt-6"
            loading={loading}
          >
            Register
          </Button>
        </form>

        {/* Login Redirect */}
        <div className="text-center pt-4 border-t border-slate-100 dark:border-slate-800/60 text-sm">
          <span className="text-slate-500 dark:text-slate-400">
            Already have an account?{' '}
          </span>
          <Link
            to="/login"
            className="font-bold text-emerald-600 hover:text-emerald-700 dark:text-emerald-450 dark:hover:text-emerald-350 transition-colors"
          >
            Sign In Here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
