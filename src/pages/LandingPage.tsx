import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Users, BrainCircuit, Bot, Quote, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';
import { faker } from '@faker-js/faker/locale/pt_BR';

const LandingHeader = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={cn(
            "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
            scrolled ? "bg-background/80 backdrop-blur-sm border-b" : "bg-transparent"
        )}>
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Link to="/" className="flex items-center space-x-2">
                    <Dumbbell className="h-8 w-8 text-primary" />
                    <span className="text-xl font-bold text-foreground">Gym AI</span>
                </Link>
                <nav className="hidden md:flex items-center space-x-6">
                    <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-primary">Funcionalidades</a>
                    <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-primary">Preços</a>
                    <a href="#testimonials" className="text-sm font-medium text-muted-foreground hover:text-primary">Depoimentos</a>
                </nav>
                <nav className="flex items-center space-x-2">
                    <Link to="/login">
                        <Button variant="ghost">Entrar</Button>
                    </Link>
                    <Link to="/signup">
                        <Button className="hidden sm:inline-flex">Comece Agora</Button>
                    </Link>
                </nav>
            </div>
        </header>
    );
};

const FeatureCard = ({ icon, title, children }: { icon: React.ReactNode, title: string, children: React.ReactNode }) => (
    <div className="bg-card p-6 rounded-lg border text-center transform hover:-translate-y-2 transition-transform duration-300">
        <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
            {icon}
        </div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm">{children}</p>
    </div>
);

const TestimonialCard = ({ name, role, avatar, text }: { name: string, role: string, avatar: string, text: string }) => (
    <div className="bg-card p-6 rounded-lg border">
        <Quote className="w-8 h-8 text-primary/50 mb-4" />
        <p className="text-muted-foreground mb-6">{text}</p>
        <div className="flex items-center">
            <img src={avatar} alt={name} className="w-12 h-12 rounded-full mr-4" />
            <div>
                <p className="font-semibold text-foreground">{name}</p>
                <p className="text-sm text-muted-foreground">{role}</p>
            </div>
        </div>
    </div>
);

const PricingCard = ({ plan, price, features, popular = false }: { plan: string, price: string, features: string[], popular?: boolean }) => (
    <div className={cn("border rounded-lg p-8 flex flex-col relative", popular ? "border-primary shadow-2xl shadow-primary/20" : "bg-card")}>
        {popular && <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 px-3 py-1 text-sm font-semibold text-primary-foreground bg-primary rounded-full">Mais Popular</div>}
        <h3 className="text-2xl font-bold text-center mb-2">{plan}</h3>
        <p className="text-4xl font-extrabold text-center mb-6">{price}<span className="text-base font-medium text-muted-foreground">/mês</span></p>
        <ul className="space-y-4 mb-8 flex-grow">
            {features.map((feature, i) => (
                <li key={i} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                </li>
            ))}
        </ul>
        <Button className="w-full" variant={popular ? "default" : "outline"}>Escolher Plano</Button>
    </div>
);

const LandingPage: React.FC = () => {
  const testimonials = [
    { name: faker.person.fullName(), role: 'Dono da Academia Fit+', avatar: faker.image.avatar(), text: 'O Gym AI transformou a forma como interagimos com nossos alunos. O engajamento nunca foi tão alto!' },
    { name: faker.person.fullName(), role: 'Personal Trainer na Powerhouse', avatar: faker.image.avatar(), text: 'A personalização dos treinos é fantástica. Consigo criar rotinas muito mais eficientes em menos tempo.' },
    { name: faker.person.fullName(), role: 'Gerente da Iron Gym', avatar: faker.image.avatar(), text: 'A gestão de alunos ficou incrivelmente simples e o suporte via WhatsApp é um diferencial que os clientes amam.' },
  ];

  return (
    <div className="bg-background text-foreground">
        <LandingHeader />

        <main className="relative min-h-screen flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 z-0">
                <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop" alt="Pessoa se exercitando em uma academia" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-black/30"></div>
            </div>
            <div className="container mx-auto px-6 text-center relative z-10">
                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-4xl md:text-6xl lg:text-7xl font-black mb-4 leading-tight text-white"
                >
                    Eleve sua Academia ao <span className="text-primary">Nível Pro</span>
                </motion.h1>
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-8"
                >
                    Personalize treinos com IA, engaje alunos no WhatsApp e gerencie tudo em um painel que trabalha por você.
                </motion.p>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                >
                    <Link to="/signup">
                        <Button size="lg" className="text-lg shadow-lg shadow-primary/30">Quero um Teste Gratuito</Button>
                    </Link>
                </motion.div>
            </div>
        </main>

        <section id="features" className="py-24 bg-background">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Tudo que você precisa. E um pouco mais.</h2>
                    <p className="text-muted-foreground">Ferramentas inteligentes para academias que não se contentam com o básico.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <FeatureCard icon={<Users className="w-8 h-8 text-primary" />} title="Gestão de Alunos 360°">
                        De dados pessoais a histórico de treinos, tenha uma visão completa de cada aluno.
                    </FeatureCard>
                    <FeatureCard icon={<BrainCircuit className="w-8 h-8 text-primary" />} title="IA Personal Trainer">
                        Cria treinos únicos baseados em objetivos, nível e restrições físicas.
                    </FeatureCard>
                    <FeatureCard icon={<Bot className="w-8 h-8 text-primary" />} title="Concierge no WhatsApp">
                        Engaje, motive e responda dúvidas 24/7 com um bot que parece humano.
                    </FeatureCard>
                    <FeatureCard icon={<Dumbbell className="w-8 h-8 text-primary" />} title="Biblioteca de Exercícios">
                        Construa sua base de treinos com vídeos e instruções detalhadas. Sua marca, suas regras.
                    </FeatureCard>
                </div>
            </div>
        </section>

        <section id="pricing" className="py-24 bg-secondary">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Um Plano para Cada Tamanho de Academia</h2>
                    <p className="text-muted-foreground">Comece pequeno, sonhe grande. Nossos preços escalam com você.</p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    <PricingCard plan="Básico" price="R$99" features={['Até 50 alunos', 'Gestão de Alunos', 'Biblioteca de Exercícios', 'Suporte por Email']} />
                    <PricingCard plan="Pro" price="R$199" popular={true} features={['Até 200 alunos', 'Tudo do Básico', 'IA Personal Trainer', 'Bot para WhatsApp', 'Analytics do Aluno', 'Suporte Prioritário']} />
                    <PricingCard plan="Enterprise" price="Custom" features={['Alunos Ilimitados', 'Tudo do Pro', 'Marca Branca', 'API de Integração', 'Gerente de Conta Dedicado']} />
                </div>
            </div>
        </section>

        <section id="testimonials" className="py-24 bg-background">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Amado por Donos de Academia e Personais</h2>
                    <p className="text-muted-foreground">Não acredite apenas na nossa palavra. Veja o que nossos parceiros dizem.</p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => <TestimonialCard key={i} {...t} />)}
                </div>
            </div>
        </section>

        <footer className="py-8 bg-card border-t">
            <div className="container mx-auto px-6 text-center text-muted-foreground">
                <p>&copy; {new Date().getFullYear()} Gym AI. Construído com 💜 por Dualite Alpha.</p>
            </div>
        </footer>
    </div>
  );
};

export default LandingPage;
