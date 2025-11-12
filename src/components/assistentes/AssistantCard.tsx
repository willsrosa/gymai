import React from 'react';
import { Link } from 'react-router-dom';
import { Prompt } from '../../types';
import { Bot, Stethoscope, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface AssistantCardProps {
    assistant: Prompt;
}

const assistantIcons: { [key: string]: React.ElementType } = {
    'Assistente de Treino': Bot,
    'Assistente de Dieta': Stethoscope,
};

const AssistantCard: React.FC<AssistantCardProps> = ({ assistant }) => {
    const Icon = assistantIcons[assistant.name] || Bot;
    const description = assistant.content.split('.').slice(0, 2).join('.') + '.';

    return (
        <motion.div
            whileHover={{ y: -5, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }}
            transition={{ duration: 0.2 }}
        >
            <Link 
                to={`/assistentes/${encodeURIComponent(assistant.name)}`} 
                className="block bg-card p-6 rounded-lg border h-full group"
            >
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <h2 className="text-xl font-bold text-foreground">{assistant.name}</h2>
                        <p className="text-sm text-muted-foreground">Clique para editar</p>
                    </div>
                    <div className="p-3 bg-primary/10 rounded-full">
                        <Icon className="w-6 h-6 text-primary" />
                    </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                    {description}
                </p>
                <div className="flex items-center text-primary font-semibold text-sm group-hover:underline">
                    Gerenciar Assistente
                    <ChevronRight className="w-4 h-4 ml-1 transform transition-transform group-hover:translate-x-1" />
                </div>
            </Link>
        </motion.div>
    );
};

export default AssistantCard;
