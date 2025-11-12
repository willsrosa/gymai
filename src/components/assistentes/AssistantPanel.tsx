import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '../../lib/supabase';
import { useToast } from '../../hooks/useToast';
import { Button } from '../ui/Button';
import { Loader2, Save, Sparkles, AlertTriangle, Send } from 'lucide-react';
import { Textarea } from '../ui/Textarea';
import { Input } from '../ui/Input';
import { Prompt } from '../../types';
import OpenAI from 'openai';

interface AssistantPanelProps {
    assistantName: string;
    assistantDescription: string;
}

interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
}

const AssistantPanel: React.FC<AssistantPanelProps> = ({ assistantName, assistantDescription }) => {
    const [prompt, setPrompt] = useState<Prompt | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [testing, setTesting] = useState(false);
    const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
    const [userInput, setUserInput] = useState('');
    const { addToast } = useToast();

    const openAiKey = import.meta.env.VITE_OPENAI_API_KEY;

    const fetchPrompt = useCallback(async () => {
        setLoading(true);
        const { data, error } = await supabase.from('prompts').select('*').eq('name', assistantName).single();
        if (error || !data) {
            addToast({ title: 'Erro', description: `Não foi possível carregar o prompt para ${assistantName}.`, type: 'error' });
        } else {
            setPrompt(data);
        }
        setLoading(false);
    }, [addToast, assistantName]);

    useEffect(() => {
        fetchPrompt();
    }, [fetchPrompt]);

    const handleSave = async () => {
        if (!prompt) return;
        setSaving(true);
        const { error } = await supabase.from('prompts').update({ content: prompt.content }).eq('id', prompt.id);
        if (error) {
            addToast({ title: 'Erro', description: 'Não foi possível salvar o prompt.', type: 'error' });
        } else {
            addToast({ title: 'Sucesso!', description: 'Prompt salvo com sucesso.', type: 'success' });
        }
        setSaving(false);
    };
    
    const handleTest = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!userInput.trim() || !prompt) return;

        if (!openAiKey || openAiKey === 'YOUR_API_KEY') {
            addToast({ title: 'Configuração Necessária', description: 'Por favor, adicione sua chave da OpenAI no arquivo .env para testar o assistente.', type: 'warning' });
            return;
        }

        const newHistory: ChatMessage[] = [...chatHistory, { role: 'user', content: userInput }];
        setChatHistory(newHistory);
        setUserInput('');
        setTesting(true);

        try {
            const openai = new OpenAI({ apiKey: openAiKey, dangerouslyAllowBrowser: true });
            const completion = await openai.chat.completions.create({
                model: 'gpt-3.5-turbo',
                messages: [
                    { role: 'system', content: prompt.content },
                    ...newHistory.map(msg => ({ role: msg.role, content: msg.content }))
                ],
            });

            const assistantResponse = completion.choices[0].message.content;
            if (assistantResponse) {
                setChatHistory(prev => [...prev, { role: 'assistant', content: assistantResponse }]);
            }
        } catch (error: any) {
            addToast({ title: 'Erro na API da OpenAI', description: error.message || 'Não foi possível obter uma resposta.', type: 'error' });
        } finally {
            setTesting(false);
        }
    };

    if (loading) {
        return <div className="flex justify-center items-center p-10"><Loader2 className="h-8 w-8 animate-spin" /></div>;
    }

    if (!prompt) {
        return <div className="text-center p-10 text-muted-foreground">Não foi possível encontrar o assistente. Verifique se a migração do banco de dados foi executada.</div>;
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Painel de Edição */}
            <div className="bg-card p-6 rounded-lg border">
                <h2 className="text-xl font-bold flex items-center"><Sparkles className="w-5 h-5 mr-2 text-primary" /> Personalidade do Assistente</h2>
                <p className="text-muted-foreground mt-1 mb-6">{assistantDescription}</p>
                <Textarea
                    value={prompt.content}
                    onChange={(e) => setPrompt({ ...prompt, content: e.target.value })}
                    className="min-h-[300px] text-base font-mono"
                    placeholder="Defina aqui o prompt do sistema para o seu assistente..."
                />
                <div className="text-right mt-4">
                    <Button onClick={handleSave} disabled={saving}>
                        {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                        Salvar Personalidade
                    </Button>
                </div>
            </div>

            {/* Painel de Teste */}
            <div className="bg-card rounded-lg border flex flex-col">
                <div className="p-6 border-b">
                    <h2 className="text-xl font-bold">Teste do Assistente</h2>
                    <p className="text-muted-foreground mt-1">Converse com seu assistente para testar a personalidade definida.</p>
                </div>
                
                {!openAiKey || openAiKey === 'YOUR_API_KEY' ? (
                    <div className="p-6 text-center text-orange-600 dark:text-orange-400 bg-orange-500/10 m-6 rounded-lg border border-orange-500/20">
                        <AlertTriangle className="mx-auto h-8 w-8 mb-2" />
                        <h3 className="font-semibold">Chave da API da OpenAI não encontrada</h3>
                        <p className="text-sm">Adicione `VITE_OPENAI_API_KEY` ao seu arquivo `.env` para habilitar o teste.</p>
                    </div>
                ) : (
                    <>
                        <div className="p-6 flex-1 overflow-y-auto h-96 space-y-4">
                            {chatHistory.map((msg, index) => (
                                <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-xs md:max-w-md p-3 rounded-lg ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}>
                                        <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                                    </div>
                                </div>
                            ))}
                             {testing && (
                                <div className="flex justify-start">
                                    <div className="max-w-xs md:max-w-md p-3 rounded-lg bg-secondary">
                                       <Loader2 className="w-5 h-5 animate-spin" />
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="p-4 border-t bg-background/50">
                            <form onSubmit={handleTest} className="flex items-center space-x-2">
                                <Input
                                    value={userInput}
                                    onChange={(e) => setUserInput(e.target.value)}
                                    placeholder="Digite sua mensagem..."
                                    disabled={testing}
                                />
                                <Button type="submit" size="icon" disabled={testing || !userInput.trim()}>
                                    {testing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                                </Button>
                            </form>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default AssistantPanel;
