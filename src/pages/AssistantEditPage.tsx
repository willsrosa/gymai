import React from 'react';
import { useParams, Link } from 'react-router-dom';
import AssistantPanel from '../components/assistentes/AssistantPanel';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';

const assistantDescriptions: { [key: string]: string } = {
    'Assistente de Treino': 'Este é o seu Personal Trainer virtual. Ele é responsável por criar mensagens motivacionais, dar dicas de execução de exercícios e adaptar os treinos.',
    'Assistente de Dieta': 'Esta é a sua Nutricionista virtual. Ela calcula necessidades calóricas, sugere distribuição de macronutrientes e dá dicas de alimentação saudável.',
};

const AssistantEditPage: React.FC = () => {
    const { assistantName } = useParams<{ assistantName: string }>();
    const decodedAssistantName = assistantName ? decodeURIComponent(assistantName) : '';
    const description = assistantDescriptions[decodedAssistantName] || 'Gerencie a personalidade e o conhecimento deste assistente.';

    return (
        <div>
            <div className="mb-6">
                <Link to="/assistentes">
                    <Button variant="ghost" className="mb-4">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Voltar para todos os assistentes
                    </Button>
                </Link>
                <h1 className="text-3xl font-bold text-foreground">{decodedAssistantName}</h1>
                <p className="text-muted-foreground mt-1">
                    Ajuste o prompt do sistema e teste as respostas em tempo real.
                </p>
            </div>
            
            <AssistantPanel
                assistantName={decodedAssistantName}
                assistantDescription={description}
            />
        </div>
    );
};

export default AssistantEditPage;
