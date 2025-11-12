import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Prompt } from '../types';
import { Loader2 } from 'lucide-react';
import AssistantCard from '../components/assistentes/AssistantCard';

const AssistentesHubPage: React.FC = () => {
    const [assistants, setAssistants] = useState<Prompt[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchAssistants = async () => {
            setLoading(true);
            const { data, error } = await supabase.from('prompts').select('*');
            if (error) {
                console.error("Error fetching assistants:", error);
                setError("Não foi possível carregar os assistentes.");
            } else {
                setAssistants(data);
            }
            setLoading(false);
        };
        fetchAssistants();
    }, []);

    return (
        <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Central de Assistentes de IA</h1>
            <p className="text-muted-foreground mb-8">
                Gerencie a personalidade e o conhecimento de cada assistente para moldar a experiência do seu aluno.
            </p>

            {loading && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {Array.from({ length: 2 }).map((_, i) => (
                        <div key={i} className="bg-card p-6 rounded-lg border animate-pulse">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <div className="h-6 bg-secondary rounded w-48 mb-2"></div>
                                    <div className="h-4 bg-secondary rounded w-32"></div>
                                </div>
                                <div className="h-12 w-12 bg-secondary rounded-full"></div>
                            </div>
                            <div className="h-4 bg-secondary rounded w-full mb-1"></div>
                            <div className="h-4 bg-secondary rounded w-full mb-1"></div>
                            <div className="h-4 bg-secondary rounded w-3/4"></div>
                        </div>
                    ))}
                </div>
            )}

            {!loading && error && (
                <div className="text-center py-10 bg-card border border-destructive/20 rounded-lg">
                    <p className="text-destructive font-semibold">Ocorreu um erro</p>
                    <p className="text-muted-foreground mt-1">{error}</p>
                </div>
            )}

            {!loading && !error && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {assistants.map(assistant => (
                        <AssistantCard key={assistant.id} assistant={assistant} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default AssistentesHubPage;
