import React, { useState } from 'react';
import { auth, sendEmailVerification, User } from '../firebase';

interface VerifyEmailScreenProps {
  user: User;
  onSignOut: () => void;
}

const VerifyEmailScreen: React.FC<VerifyEmailScreenProps> = ({ user, onSignOut }) => {
  const [isSending, setIsSending] = useState(false);
  const [message, setMessage] = useState('');

  const handleResend = async () => {
    if (isSending) return;
    setIsSending(true);
    setMessage('');
    try {
      await sendEmailVerification(user);
      setMessage('A new verification email has been sent. Please check your inbox (and spam folder).');
    } catch (error) {
      console.error("Error resending verification email:", error);
      setMessage('Failed to send verification email. Please try again in a few moments.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-slate-100 dark:bg-slate-900 p-4">
      <div className="max-w-md w-full p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl text-center">
        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-sky-100 dark:bg-sky-900/50">
          <svg className="h-6 w-6 text-sky-600 dark:text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <h2 className="mt-5 text-2xl font-bold text-slate-900 dark:text-white">Verify your email</h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          We've sent a verification link to <strong className="text-slate-800 dark:text-slate-200">{user.email}</strong>.
          Please check your inbox to continue. After verifying, please refresh this page to log in.
        </p>
        
        <div className="mt-4 text-sm text-slate-500 dark:text-slate-400 flex items-center justify-center space-x-1">
          <span>Email not in inbox?</span>
          <div className="relative group flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400 cursor-pointer" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 p-3 bg-slate-800 text-white text-xs text-left rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
              If you don't see the email, please check your spam or junk folder. As this app is in its Beta version, some email providers may flag the verification email. Once verified, come back and refresh this page to log in.
              <svg className="absolute text-slate-800 h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255" xmlSpace="preserve"><polygon className="fill-current" points="0,0 127.5,127.5 255,0"/></svg>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <button
            onClick={handleResend}
            disabled={isSending}
            className="w-full bg-sky-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-sky-700 transition-colors shadow-lg disabled:bg-sky-400 disabled:cursor-not-allowed"
          >
            {isSending ? 'Sending...' : 'Resend Verification Email'}
          </button>
          <button
            onClick={onSignOut}
            className="w-full text-slate-700 dark:text-slate-300 font-semibold py-2 px-4 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            Sign Out
          </button>
        </div>
        {message && <p className="mt-4 text-sm text-green-600 dark:text-green-400">{message}</p>}
      </div>
    </div>
  );
};

export default VerifyEmailScreen;