import React from 'react';

export function Footer() {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="bg-primary text-primary-foreground">
            <div className="container mx-auto py-6 px-4 md:px-6 text-center text-sm">
                <p>&copy; {currentYear} Eva Nyangasi. All Rights Reserved.</p>
                <p className="text-xs opacity-70 mt-1">EPK built with Firebase App Hosting.</p>
            </div>
        </footer>
    );
}
