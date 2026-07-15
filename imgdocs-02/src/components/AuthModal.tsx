/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { X, Mail, Lock, UserPlus, LogIn, AlertCircle, Loader2, UserCheck } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultMode?: 'login' | 'signup';
  onSimulateLogin?: (email: string) => void;
}

export default function AuthModal({ isOpen, onClose, defaultMode = 'login', onSimulateLogin }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup'>(defaultMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showDemoBypass, setShowDemoBypass] = useState(false);

  if (!isOpen) return null;

  const handleSimulatedLogin = () => {
    const demoEmail = email || 'demo@imgdocs.com';
    if (onSimulateLogin) {
      onSimulateLogin(demoEmail);
    }
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (mode === 'signup') {
        if (password.length < 6) {
          throw new Error('Password must be at least 6 characters long.');
        }
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      onClose();
    } catch (err: any) {
      console.error(err);
      let message = err.message;
      if (err.code === 'auth/operation-not-allowed' || message?.includes('operation-not-allowed') || message?.includes('disabled') || message?.includes('configuration-not-found') || message?.includes('auth-domain')) {
        // Transparent, instant fallback to Local/Offline Account
        const demoEmail = email || 'demo@imgdocs.com';
        if (onSimulateLogin) {
          onSimulateLogin(demoEmail);
        }
        onClose();
        return;
      } else if (err.code === 'auth/invalid-credential') {
        message = 'Invalid email or password. Please verify your credentials and try again.';
      } else if (err.code === 'auth/email-already-in-use') {
        message = 'This email address is already in use.';
      } else if (err.code === 'auth/invalid-email') {
        message = 'The email address is invalid.';
      } else if (err.code === 'auth/weak-password') {
        message = 'The password is too weak. Please use at least 6 characters.';
      }
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in" id="auth-modal-overlay">
      <div 
        className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-slate-100 flex flex-col"
        onClick={(e) => e.stopPropagation()}
        id="auth-modal-container"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 rounded-lg p-1 transition-colors hover:bg-slate-50 cursor-pointer"
          id="auth-close-btn"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header Tabs */}
        <div className="flex border-b border-slate-100 mb-6 mt-2" id="auth-tabs">
          <button
            type="button"
            onClick={() => { setMode('login'); setError(null); }}
            className={`flex-1 pb-3 text-center text-sm font-bold border-b-2 transition-all cursor-pointer ${
              mode === 'login'
                ? 'border-primary text-primary'
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => { setMode('signup'); setError(null); }}
            className={`flex-1 pb-3 text-center text-sm font-bold border-b-2 transition-all cursor-pointer ${
              mode === 'signup'
                ? 'border-primary text-primary'
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Title */}
        <div className="text-center mb-6">
          <h3 className="font-display text-2xl font-bold text-slate-800">
            {mode === 'login' ? 'Welcome back' : 'Create free account'}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {mode === 'login' 
              ? 'Access your private conversion history logs securely' 
              : 'Save your file conversion logs completely free'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email input */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-primary focus:bg-white focus:outline-none transition-colors"
                id="auth-email-input"
              />
            </div>
          </div>

          {/* Password input */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-primary focus:bg-white focus:outline-none transition-colors"
                id="auth-password-input"
              />
            </div>
          </div>

          {/* Error display */}
          {error && (
            <div className="flex items-start gap-2 rounded-xl bg-red-50 p-3.5 border border-red-100 text-red-800 text-xs font-medium animate-fade-in">
              <AlertCircle className="h-4 w-4 shrink-0 text-primary mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary py-3 px-4 text-sm font-bold text-white shadow-lg shadow-red-500/15 hover:bg-primary-hover transition-all active:scale-[0.98] disabled:bg-slate-300 disabled:cursor-not-allowed cursor-pointer"
            id="auth-submit-btn"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : mode === 'login' ? (
              <>
                <LogIn className="h-4 w-4" />
                <span>Log In</span>
              </>
            ) : (
              <>
                <UserPlus className="h-4 w-4" />
                <span>Create Account</span>
              </>
            )}
          </button>

          {showDemoBypass && (
            <button
              type="button"
              onClick={handleSimulatedLogin}
              className="w-full mt-2 flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 px-4 text-sm font-bold text-white shadow-lg hover:bg-emerald-700 transition-all cursor-pointer animate-fade-in"
              id="auth-demo-bypass-btn"
            >
              <UserCheck className="h-4 w-4" />
              <span>Login with Offline Demo Account</span>
            </button>
          )}

          <div className="text-center pt-2">
            <button
              type="button"
              onClick={handleSimulatedLogin}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer underline"
              id="auth-guest-bypass-link"
            >
              Bypass Auth and Sign In as Guest
            </button>
          </div>
        </form>

        {/* Disclaimer info */}
        <div className="mt-6 border-t border-slate-100 pt-4 text-center text-[10px] font-medium text-slate-400">
          We protect your privacy. Files themselves are never saved on servers — only the file log titles & counts are saved for tracking.
        </div>
      </div>
    </div>
  );
}
