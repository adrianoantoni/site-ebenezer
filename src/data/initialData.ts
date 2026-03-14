import { Post, Event, Ministry, User, Comment, ContactMessage, SiteSettings, Leader, ServiceTime } from '../types';

export const FALLBACK_IMG = "https://picsum.photos/seed/fallback/800/600";

export const INITIAL_POSTS: Post[] = [
    {
        id: 'post-1',
        title: 'A Importância da Comunidade',
        excerpt: 'Descubra como viver em comunhão fortalece a fé e o espírito.',
        content: 'Viver em comunidade é um dos pilares da fé cristã. Quando nos reunimos, não apenas compartilhamos momentos, mas fortalecemos uns aos outros. A Bíblia nos ensina que "onde estiverem dois ou três reunidos em meu nome, aí estou eu no meio deles".',
        author: 'Pastor João',
        date: '2023-10-15',
        imageUrl: 'https://picsum.photos/seed/church1/800/400',
        tags: ['Fé', 'Comunidade'],
        likes: 12,
        loves: 4
    },
    {
        id: 'post-2',
        title: 'Retiro de Jovens 2023',
        excerpt: 'Um final de semana transformador para a nossa juventude.',
        content: 'O retiro deste ano foi incrível. Tivemos mais de 50 jovens reunidos para adorar e aprender mais sobre a palavra.',
        author: 'Líder Marcos',
        date: '2023-09-20',
        imageUrl: 'https://picsum.photos/seed/youth/800/400',
        tags: ['Jovens', 'Eventos'],
        likes: 25,
        loves: 10
    }
];

export const INITIAL_EVENTS: Event[] = [
    {
        id: 'event-1',
        title: 'Culto de Celebração',
        description: 'Venha celebrar conosco neste domingo especial. Teremos louvor, palavra e comunhão.',
        date: '2023-11-05',
        time: '19:00',
        location: 'Templo Principal',
        imageUrl: 'https://picsum.photos/seed/worship/600/400',
        type: 'default',
        likes: 10,
        loves: 5
    },
    {
        id: 'event-2',
        title: 'Bazar Beneficente',
        description: 'Toda a renda será revertida para as obras sociais. Traga sua família e colabore.',
        date: '2023-11-12',
        time: '09:00',
        location: 'Salão Social',
        imageUrl: 'https://picsum.photos/seed/charity/600/400',
        type: 'default',
        likes: 5,
        loves: 2
    }
];

export const INITIAL_MINISTRIES: Ministry[] = [
    {
        id: '1',
        name: 'Ministério Infantil',
        description: 'Cuidando dos pequenos com amor e ensinando os primeiros passos na fé através de atividades lúdicas e bíblicas.',
        leader: 'Tia Ana',
        leaderRole: 'Coordenadora',
        imageUrl: 'https://picsum.photos/seed/kids/400/300'
    },
    {
        id: '2',
        name: 'Juventude (Jovens+)',
        description: 'Um espaço vibrante para jovens crescerem, se conectarem e impactarem o mundo com seus talentos e energia.',
        leader: 'Marcos Oliveira',
        leaderRole: 'Líder de Jovens',
        imageUrl: 'https://picsum.photos/seed/youth/400/300'
    },
    {
        id: '3',
        name: 'Louvor e Adoração',
        description: 'Levando a igreja à presença de Deus através da música, das artes e da expressão genuína de louvor.',
        leader: 'Pr. Carlos',
        leaderRole: 'Ministro de Louvor',
        imageUrl: 'https://picsum.photos/seed/music/400/300'
    },
    {
        id: '4',
        name: 'Ação Social',
        description: 'Mãos estendidas para ajudar quem mais precisa em nossa comunidade, refletindo o amor de Cristo na prática.',
        leader: 'Diaconisa Marta',
        leaderRole: 'Diretora Social',
        imageUrl: 'https://picsum.photos/seed/help/400/300'
    }
];

export const INITIAL_USERS: User[] = [
    { id: '1', name: 'Administrador Principal', email: 'admin@ecclesia.com', role: 'admin' },
    { id: '2', name: 'Maria Silva', email: 'maria@ecclesia.com', role: 'editor' },
];

export const INITIAL_COMMENTS: Comment[] = [
    {
        id: '1',
        postId: 'post-1',
        author: 'Ana Souza',
        content: 'Mensagem abençoada!',
        date: '2023-10-16',
        isFlagged: false,
        likes: 2,
        loves: 0,
        replies: []
    },
];

export const INITIAL_MESSAGES: ContactMessage[] = [
    { id: '1', name: 'Roberto Carlos', email: 'roberto@email.com', message: 'Gostaria de saber o horário do grupo de jovens.', date: '2023-10-25', read: false }
];

export const INITIAL_SETTINGS: SiteSettings = {
    name: 'Ecclesia',
    logoUrl: '',
    heroImageUrl: 'https://picsum.photos/seed/church-hero/1920/1080',
    email: 'contato@ecclesia.com',
    phone: '(11) 99999-9999',
    address: 'Rua das Flores, 123 - Centro, Lisboa - PT',
    history: 'Fundada em 1990, a Igreja Ecclesia nasceu do sonho de um pequeno grupo de famílias que desejavam criar uma comunidade autêntica.',
    mission: 'Transformar vidas através do amor de Deus, discipulando pessoas para que se tornem seguidores devotos de Cristo.',
    vision: 'Ser uma igreja relevante para a cidade, conhecida pelo amor prático e pela fidelidade às Escrituras.',
    leaders: [
        { id: '1', name: 'Pastor João', role: 'Pastor Sênior', imageUrl: 'https://picsum.photos/seed/leader1/300/300', type: 'pastor', priority: 0 },
        { id: '2', name: 'Pastora Ana', role: 'Pastora Auxiliar', imageUrl: 'https://picsum.photos/seed/leader2/300/300', type: 'pastor', priority: 1 }
    ],
    serviceTimes: [
        { id: '1', day: 'Domingo', time: '09:00', description: 'Culto Matutino' },
        { id: '2', day: 'Domingo', time: '19:00', description: 'Culto de Celebração' },
        { id: '3', day: 'Quarta-feira', time: '20:00', description: 'Estudo Bíblico' }
    ]
};
