import React from 'react';

const SettingsPage: React.FC = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold text-foreground mb-6">Configurações</h1>
            <div className="bg-card p-8 rounded-lg border">
                <h2 className="text-xl font-semibold mb-4">Em Construção</h2>
                <p className="text-muted-foreground">
                    Esta página está sendo preparada! Em breve, você poderá gerenciar as configurações da sua conta, integrações e preferências da aplicação aqui.
                </p>
            </div>
        </div>
    );
};

export default SettingsPage;
