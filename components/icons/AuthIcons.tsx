import React from 'react';

export const GoogleIcon: React.FC = () => (
    <svg className="w-5 h-5 mr-3" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
        <path fill="currentColor" d="M488 261.8C488 403.3 381.7 512 244 512 110.3 512 0 401.7 0 264.1S110.3 16 244 16c66.9 0 123.8 25.5 168.9 68.1l-64.4 62.4c-20-18.2-47.5-30.8-96.5-30.8-74.8 0-136.2 61.5-136.2 137.2 0 75.7 61.4 137.2 136.2 137.2 87.2 0 119.3-52.8 123.1-80.4H244V261.8h244z"></path>
    </svg>
);

export const ChevronLeftIcon: React.FC = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
);

export const EyeIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400 hover:text-slate-200" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
        <path fillRule="evenodd" d="M.458 10C3.732 4.943 9.522 3 12 3s8.268 1.943 11.542 7c-3.274 5.057-9.02 7-11.542 7S3.732 15.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
    </svg>
);

export const EyeOffIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400 hover:text-slate-200" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 4 12 4c-1.261 0-2.491.213-3.662.611l-1.026-1.026zM12 12a2 2 0 11-2-2 2 2 0 012 2z" clipRule="evenodd" />
        <path d="M2.458 10C3.732 14.057 7.522 16 12 16s8.268-1.943 9.542-6c-1.274-4.057-5.064-6-9.542-6-1.261 0-2.491.213-3.662.611l-1.42-1.42A12.024 12.024 0 00.458 10z" />
    </svg>
);
