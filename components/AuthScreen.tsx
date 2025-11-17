import React, { useState } from 'react';
import { ChevronLeftIcon, EyeIcon, EyeOffIcon } from './icons/AuthIcons';
import { useTheme } from '../contexts/ThemeContext';
import { SunIcon, MoonIcon } from './icons/ThemeIcons';
import { 
    auth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword,
    sendEmailVerification 
} from '../firebase';

interface AuthScreenProps {
  onBack: () => void;
}

const AuthScreen: React.FC<AuthScreenProps> = ({ onBack }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
        setError("Please enter email and password.");
        return;
    }
    setIsLoading(true);
    setError(null);
    try {
        if (isSignUp) {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            await sendEmailVerification(userCredential.user);
            // App.tsx's onAuthStateChanged listener will handle the next steps.
        } else {
            await signInWithEmailAndPassword(auth, email, password);
        }
    } catch (err) {
        if (typeof err === 'object' && err !== null && 'code' in err) {
            const firebaseError = err as { code: string };
            switch (firebaseError.code) {
                case 'auth/email-already-in-use':
                    setError('This email is already in use. Please sign in.');
                    break;
                case 'auth/invalid-email':
                    setError('Please enter a valid email address.');
                    break;
                case 'auth/weak-password':
                    setError('Password should be at least 6 characters.');
                    break;
                case 'auth/user-not-found':
                case 'auth/wrong-password':
                case 'auth/invalid-credential':
                    setError('Invalid email or password.');
                    break;
                default:
                    setError('An unexpected error occurred. Please try again.');
                    console.error(err);
            }
        } else {
            setError('An unexpected error occurred. Please try again.');
            console.error(err);
        }
    } finally {
        setIsLoading(false);
    }
  };

  const toggleMode = () => {
    setIsSignUp(prev => !prev);
    setEmail('');
    setPassword('');
    setError(null);
  };

  return (
    <div className="relative bg-slate-900 h-screen text-white overflow-hidden flex items-center justify-center p-4">
        <div className="absolute top-4 left-4 z-20">
             <button
                onClick={onBack}
                className="p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Go Back"
                title="Go Back"
            >
                <ChevronLeftIcon />
            </button>
        </div>
       <div className="absolute top-4 right-4 z-20">
             <button
                onClick={toggleTheme}
                className="p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Toggle theme"
            >
                {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>
        </div>
      
      <div className="relative z-10 w-full max-w-md p-8 bg-white/10 dark:bg-slate-800/50 backdrop-blur-md rounded-2xl shadow-2xl border border-white/10">
        <h2 className="text-3xl font-bold text-center text-white mb-2">
            {isSignUp ? 'Create Account' : 'Welcome Back'}
        </h2>
        <p className="text-center text-slate-300 mb-6">
            {isSignUp ? 'Get started by creating a new account.' : 'Sign in to continue to your reports.'}
        </p>
        
        {error && <p className="text-red-400 text-sm text-center mb-4 bg-red-900/50 p-3 rounded-md">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-300">
              Email address
            </label>
            <div className="mt-1">
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-md text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password"className="block text-sm font-medium text-slate-300">
              Password
            </label>
            <div className="mt-1 relative">
              <input
                id="password"
                name="password"
                type={isPasswordVisible ? 'text' : 'password'}
                autoComplete={isSignUp ? "new-password" : "current-password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-md text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setIsPasswordVisible(prev => !prev)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5"
                aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
              >
                {isPasswordVisible ? <EyeOffIcon /> : <EyeIcon />}
              </button>
            </div>
          </div>
            
          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 focus:ring-offset-slate-800 transition-colors disabled:bg-sky-800 disabled:cursor-not-allowed"
            >
              {isLoading ? (isSignUp ? 'Creating Account...' : 'Signing In...') : (isSignUp ? 'Sign Up' : 'Sign In')}
            </button>
          </div>
        </form>

        <div className="mt-8 text-center">
            <p className="text-sm text-slate-400">
                {isSignUp ? 'Already have an account?' : "Don't have an account?"}
                <button onClick={toggleMode} disabled={isLoading} className="font-medium text-sky-400 hover:text-sky-300 ml-1 disabled:opacity-50">
                    {isSignUp ? 'Sign In' : 'Sign Up'}
                </button>
            </p>
        </div>
      </div>
    </div>
  );
};

export default AuthScreen;
