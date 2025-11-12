import React from 'react';

// This file is deprecated and will be replaced by AssistentesPage.tsx
// It's kept here to avoid breaking the build process if something still references it.
// Please use AssistentesPage.tsx instead.

const DeprecatedPromptsPage: React.FC = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Página de Prompts Descontinuada</h1>
            <p className="text-muted-foreground mb-8">
                Esta página foi substituída pela nova página de "Assistentes".
            </p>
        </div>
    );
};

export default DeprecatedPromptsPage;
