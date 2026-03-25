import React from 'react';
import { Loader2 } from 'lucide-react';

const Loader = ({ size = 48, className = "" }) => {
    return (
        <div className={`flex items-center justify-center min-h-[200px] ${className}`}>
            <Loader2 size={size} className="animate-spin text-primary" />
        </div>
    );
};

export default Loader;
