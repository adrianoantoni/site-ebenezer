import React, { useState, useEffect } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Loader2, Info, AlertCircle, Search, X, Copy, Type, Minus, Plus, Check } from 'lucide-react';
import { BibleBook, BibleVerse } from '../types';
import { useApp } from '../hooks/useApp';

// Lista estática completa dos 66 livros da Bíblia
const BIBLE_BOOKS: BibleBook[] = [
  // Antigo Testamento (39 Livros)
  { name: 'Gênesis', search: 'Genesis', chapters: 50, testament: 'VT' },
  { name: 'Êxodo', search: 'Exodus', chapters: 40, testament: 'VT' },
  { name: 'Levítico', search: 'Leviticus', chapters: 27, testament: 'VT' },
  { name: 'Números', search: 'Numbers', chapters: 36, testament: 'VT' },
  { name: 'Deuteronômio', search: 'Deuteronomy', chapters: 34, testament: 'VT' },
  { name: 'Josué', search: 'Joshua', chapters: 24, testament: 'VT' },
  { name: 'Juízes', search: 'Judges', chapters: 21, testament: 'VT' },
  { name: 'Rute', search: 'Ruth', chapters: 4, testament: 'VT' },
  { name: '1 Samuel', search: '1 Samuel', chapters: 31, testament: 'VT' },
  { name: '2 Samuel', search: '2 Samuel', chapters: 24, testament: 'VT' },
  { name: '1 Reis', search: '1 Kings', chapters: 22, testament: 'VT' },
  { name: '2 Reis', search: '2 Kings', chapters: 25, testament: 'VT' },
  { name: '1 Crônicas', search: '1 Chronicles', chapters: 29, testament: 'VT' },
  { name: '2 Crônicas', search: '2 Chronicles', chapters: 36, testament: 'VT' },
  { name: 'Esdras', search: 'Ezra', chapters: 10, testament: 'VT' },
  { name: 'Neemias', search: 'Nehemiah', chapters: 13, testament: 'VT' },
  { name: 'Ester', search: 'Esther', chapters: 10, testament: 'VT' },
  { name: 'Jó', search: 'Job', chapters: 42, testament: 'VT' },
  { name: 'Salmos', search: 'Psalms', chapters: 150, testament: 'VT' },
  { name: 'Provérbios', search: 'Proverbs', chapters: 31, testament: 'VT' },
  { name: 'Eclesiastes', search: 'Ecclesiastes', chapters: 12, testament: 'VT' },
  { name: 'Cântico dos Cânticos', search: 'Song of Solomon', chapters: 8, testament: 'VT' },
  { name: 'Isaías', search: 'Isaiah', chapters: 66, testament: 'VT' },
  { name: 'Jeremias', search: 'Jeremiah', chapters: 52, testament: 'VT' },
  { name: 'Lamentações', search: 'Lamentations', chapters: 5, testament: 'VT' },
  { name: 'Ezequiel', search: 'Ezekiel', chapters: 48, testament: 'VT' },
  { name: 'Daniel', search: 'Daniel', chapters: 12, testament: 'VT' },
  { name: 'Oseias', search: 'Hosea', chapters: 14, testament: 'VT' },
  { name: 'Joel', search: 'Joel', chapters: 3, testament: 'VT' },
  { name: 'Amós', search: 'Amos', chapters: 9, testament: 'VT' },
  { name: 'Obadias', search: 'Obadiah', chapters: 1, testament: 'VT' },
  { name: 'Jonas', search: 'Jonah', chapters: 4, testament: 'VT' },
  { name: 'Miqueias', search: 'Micah', chapters: 7, testament: 'VT' },
  { name: 'Naum', search: 'Nahum', chapters: 3, testament: 'VT' },
  { name: 'Habacuque', search: 'Habakkuk', chapters: 3, testament: 'VT' },
  { name: 'Sofonias', search: 'Zephaniah', chapters: 3, testament: 'VT' },
  { name: 'Ageu', search: 'Haggai', chapters: 2, testament: 'VT' },
  { name: 'Zacarias', search: 'Zechariah', chapters: 14, testament: 'VT' },
  { name: 'Malaquias', search: 'Malachi', chapters: 4, testament: 'VT' },

  // Novo Testamento (27 Livros)
  { name: 'Mateus', search: 'Matthew', chapters: 28, testament: 'NT' },
  { name: 'Marcos', search: 'Mark', chapters: 16, testament: 'NT' },
  { name: 'Lucas', search: 'Luke', chapters: 24, testament: 'NT' },
  { name: 'João', search: 'John', chapters: 21, testament: 'NT' },
  { name: 'Atos', search: 'Acts', chapters: 28, testament: 'NT' },
  { name: 'Romanos', search: 'Romans', chapters: 16, testament: 'NT' },
  { name: '1 Coríntios', search: '1 Corinthians', chapters: 16, testament: 'NT' },
  { name: '2 Coríntios', search: '2 Corinthians', chapters: 13, testament: 'NT' },
  { name: 'Gálatas', search: 'Galatians', chapters: 6, testament: 'NT' },
  { name: 'Efésios', search: 'Ephesians', chapters: 6, testament: 'NT' },
  { name: 'Filipenses', search: 'Philippians', chapters: 4, testament: 'NT' },
  { name: 'Colossenses', search: 'Colossians', chapters: 4, testament: 'NT' },
  { name: '1 Tessalonicenses', search: '1 Thessalonians', chapters: 5, testament: 'NT' },
  { name: '2 Tessalonicenses', search: '2 Thessalonians', chapters: 3, testament: 'NT' },
  { name: '1 Timóteo', search: '1 Timothy', chapters: 6, testament: 'NT' },
  { name: '2 Timóteo', search: '2 Timothy', chapters: 4, testament: 'NT' },
  { name: 'Tito', search: 'Titus', chapters: 3, testament: 'NT' },
  { name: 'Filemom', search: 'Philemon', chapters: 1, testament: 'NT' },
  { name: 'Hebreus', search: 'Hebrews', chapters: 13, testament: 'NT' },
  { name: 'Tiago', search: 'James', chapters: 5, testament: 'NT' },
  { name: '1 Pedro', search: '1 Peter', chapters: 5, testament: 'NT' },
  { name: '2 Pedro', search: '2 Peter', chapters: 3, testament: 'NT' },
  { name: '1 João', search: '1 John', chapters: 5, testament: 'NT' },
  { name: '2 João', search: '2 John', chapters: 1, testament: 'NT' },
  { name: '3 João', search: '3 John', chapters: 1, testament: 'NT' },
  { name: 'Judas', search: 'Jude', chapters: 1, testament: 'NT' },
  { name: 'Apocalipse', search: 'Revelation', chapters: 22, testament: 'NT' },
];

export const Bible: React.FC = () => {
  const { showNotification } = useApp();
  const [currentBook, setCurrentBook] = useState<BibleBook>(BIBLE_BOOKS[0]);
  const [chapter, setChapter] = useState(1);
  const [verses, setVerses] = useState<BibleVerse[]>([]);
  const [loadingVerses, setLoadingVerses] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [fontSize, setFontSize] = useState(18); // Default font size
  const [copiedVerse, setCopiedVerse] = useState<number | null>(null);

  // Busca os versículos quando o Livro ou Capítulo muda
  useEffect(() => {
    const fetchVerses = async () => {
      setLoadingVerses(true);
      setError('');
      setSearchTerm('');
      try {
        // Estratégia Robusta:
        // 1. Tenta buscar usando o nome em INGLÊS + capítulo, com codificação de URL limpa.
        // Ex: "2 Peter 1" -> "2%20Peter%201"
        const queryEnglish = `${currentBook.search} ${chapter}`;
        let response = await fetch(`https://bible-api.com/${encodeURIComponent(queryEnglish)}?translation=almeida`);

        // 2. Se falhar (ex: Apocalipse ou 2 Pedro falhando com nome em inglês na API), 
        // tenta o nome em PORTUGUÊS como fallback.
        if (!response.ok) {
          console.warn(`Tentando fallback para ${currentBook.name}...`);
          const queryPortuguese = `${currentBook.name} ${chapter}`;
          response = await fetch(`https://bible-api.com/${encodeURIComponent(queryPortuguese)}?translation=almeida`);
        }

        if (!response.ok) throw new Error('Falha ao carregar versículos');

        const data = await response.json();

        const formattedVerses = data.verses.map((v: any) => ({
          verse: v.verse,
          text: v.text.replace(/\n/g, '').trim()
        }));

        setVerses(formattedVerses);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (err) {
        console.error(err);
        setError('Erro ao carregar o texto bíblico. Verifique sua conexão com a internet.');
      } finally {
        setLoadingVerses(false);
      }
    };

    fetchVerses();
  }, [currentBook, chapter]);

  const handleBookChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const bookName = e.target.value;
    const book = BIBLE_BOOKS.find(b => b.name === bookName);
    if (book) {
      setCurrentBook(book);
      setChapter(1);
    }
  };

  const getNextBookName = () => {
    const currentIndex = BIBLE_BOOKS.indexOf(currentBook);
    if (currentIndex < BIBLE_BOOKS.length - 1) {
      return BIBLE_BOOKS[currentIndex + 1].name;
    }
    return null;
  };

  const handleNextChapter = () => {
    if (chapter < currentBook.chapters) {
      setChapter(prev => prev + 1);
    } else {
      const currentIndex = BIBLE_BOOKS.indexOf(currentBook);
      if (currentIndex < BIBLE_BOOKS.length - 1) {
        setCurrentBook(BIBLE_BOOKS[currentIndex + 1]);
        setChapter(1);
      }
    }
  };

  const handlePrevChapter = () => {
    if (chapter > 1) {
      setChapter(prev => prev - 1);
    } else {
      const currentIndex = BIBLE_BOOKS.indexOf(currentBook);
      if (currentIndex > 0) {
        const prevBook = BIBLE_BOOKS[currentIndex - 1];
        setCurrentBook(prevBook);
        setChapter(prevBook.chapters);
      }
    }
  };

  const scrollToVerse = (verseNum: number) => {
    const element = document.getElementById(`verse-${verseNum}`);
    if (element) {
      const headerOffset = 180;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });

      element.classList.add('bg-yellow-100', 'transition-colors', 'duration-500');
      setTimeout(() => {
        element.classList.remove('bg-yellow-100');
      }, 3000);
    }
  };

  const handleVerseSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const verseNum = Number(e.target.value);
    if (!verseNum) return;

    if (searchTerm) {
      setSearchTerm('');
      setTimeout(() => scrollToVerse(verseNum), 100);
    } else {
      scrollToVerse(verseNum);
    }
    e.target.value = "";
  };

  const copyToClipboard = (text: string, verseNum: number) => {
    const fullText = `${currentBook.name} ${chapter}:${verseNum} - "${text}"`;
    navigator.clipboard.writeText(fullText).then(() => {
      setCopiedVerse(verseNum);
      showNotification('success', 'Versículo copiado!');
      setTimeout(() => setCopiedVerse(null), 2000);
    });
  };

  const highlightText = (text: string, highlight: string) => {
    if (!highlight.trim()) return text;
    const regex = new RegExp(`(${highlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.split(regex).map((part, i) =>
      regex.test(part) ? (
        <span key={i} className="bg-yellow-200 text-slate-900 font-semibold rounded px-0.5">{part}</span>
      ) : (
        part
      )
    );
  };

  const oldTestament = BIBLE_BOOKS.filter(b => b.testament === 'VT');
  const newTestament = BIBLE_BOOKS.filter(b => b.testament === 'NT');
  const filteredVerses = verses.filter(verse =>
    verse.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Cabeçalho */}
      <div className="bg-emerald-950 text-white py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <BookOpen size={48} className="mx-auto mb-4 text-primary-400" />
          <h1 className="text-4xl font-bold mb-4">Leitura Bíblica</h1>
          <p className="text-slate-300">"Lâmpada para os meus pés é tua palavra, e luz para o meu caminho." (Salmos 119:105)</p>
          <div className="mt-4 inline-flex items-center gap-2 bg-slate-800/50 px-4 py-1 rounded-full text-xs text-slate-400 border border-slate-700">
            <Info size={12} /> Versão: Almeida (JFA)
          </div>
        </div>
      </div>

      {/* Controles de Navegação */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="bg-white p-4 rounded-xl shadow-lg border border-slate-100 flex flex-col md:flex-row gap-4 items-center justify-between">

          <div className="flex flex-1 gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            {/* Seletor de Livro */}
            <div className="flex-1 min-w-[140px]">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Livro</label>
              <select
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-medium focus:ring-2 focus:ring-primary-500 outline-none"
                value={currentBook.name}
                onChange={handleBookChange}
              >
                <optgroup label="Antigo Testamento">
                  {oldTestament.map(book => (
                    <option key={book.name} value={book.name}>{book.name}</option>
                  ))}
                </optgroup>
                <optgroup label="Novo Testamento">
                  {newTestament.map(book => (
                    <option key={book.name} value={book.name}>{book.name}</option>
                  ))}
                </optgroup>
              </select>
            </div>

            {/* Seletor de Capítulo (Escondido se o livro só tem 1 capítulo) */}
            {currentBook.chapters > 1 && (
              <div className="w-20 sm:w-24">
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Capítulo</label>
                <select
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-medium focus:ring-2 focus:ring-primary-500 outline-none"
                  value={chapter}
                  onChange={(e) => setChapter(Number(e.target.value))}
                >
                  {Array.from({ length: currentBook.chapters }, (_, i) => i + 1).map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Seletor de Versículo */}
            <div className="w-20 sm:w-24">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Versículo</label>
              <select
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-medium focus:ring-2 focus:ring-primary-500 outline-none disabled:opacity-50"
                onChange={handleVerseSelect}
                disabled={loadingVerses || verses.length === 0}
                defaultValue=""
              >
                <option value="" disabled>Ir...</option>
                {verses.map(v => (
                  <option key={v.verse} value={v.verse}>{v.verse}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Botões de Fonte */}
          <div className="flex items-center gap-2 border-l border-r border-slate-100 px-4 mx-2 hidden lg:flex">
            <button
              onClick={() => setFontSize(prev => Math.max(14, prev - 2))}
              className="p-2 text-slate-400 hover:text-primary-600 hover:bg-slate-50 rounded"
              title="Diminuir Fonte"
            >
              <Minus size={16} />
            </button>
            <span className="text-xs font-bold text-slate-500 w-8 text-center"><Type size={14} className="inline mr-1" />{fontSize}</span>
            <button
              onClick={() => setFontSize(prev => Math.min(32, prev + 2))}
              className="p-2 text-slate-400 hover:text-primary-600 hover:bg-slate-50 rounded"
              title="Aumentar Fonte"
            >
              <Plus size={16} />
            </button>
          </div>

          {/* Botões Próximo/Anterior */}
          <div className="flex gap-2 w-full md:w-auto">
            <button
              onClick={handlePrevChapter}
              className="flex-1 md:flex-none flex items-center justify-center gap-1 px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors font-medium text-slate-700 disabled:opacity-50"
              title="Capítulo Anterior"
              disabled={currentBook.name === 'Gênesis' && chapter === 1}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={handleNextChapter}
              className="flex-1 md:flex-none flex items-center justify-center gap-1 px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors font-medium disabled:opacity-50"
              title={chapter === currentBook.chapters ? `Ir para ${getNextBookName()}` : "Próximo Capítulo"}
              disabled={currentBook.name === 'Apocalipse' && chapter === 22}
            >
              <span className="hidden sm:inline">
                {chapter === currentBook.chapters && getNextBookName()
                  ? `Ir para ${getNextBookName()}`
                  : "Próximo"}
              </span>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Área de Texto */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {error ? (
          <div className="text-center py-12 bg-red-50 rounded-xl text-red-600 border border-red-100 flex flex-col items-center">
            <AlertCircle size={48} className="mb-4 opacity-50" />
            <p className="font-bold mb-2">Ocorreu um erro</p>
            <p>{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 px-6 py-2 bg-white border border-red-200 hover:bg-red-50 text-red-700 rounded-full text-sm font-bold transition-colors shadow-sm"
            >
              Tentar Novamente
            </button>
          </div>
        ) : loadingVerses ? (
          <div className="space-y-6 animate-pulse">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-6 h-6 bg-slate-200 rounded flex-shrink-0 mt-1"></div>
                <div className="flex-1 space-y-3">
                  <div className="h-4 bg-slate-200 rounded w-full"></div>
                  <div className="h-4 bg-slate-200 rounded w-11/12"></div>
                  <div className="h-4 bg-slate-200 rounded w-4/6"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-6 md:p-12 rounded-2xl shadow-sm border border-slate-100 relative">

            <div className="flex justify-between items-end mb-8 pb-4 border-b border-slate-100">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">
                {currentBook.name} {currentBook.chapters > 1 && <span className="text-primary-600">{chapter}</span>}
              </h2>
              <div className="hidden sm:flex text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                {currentBook.testament === 'VT' ? 'Antigo Testamento' : 'Novo Testamento'}
              </div>
            </div>

            {/* Barra de Busca dentro do Capítulo */}
            <div className="mb-8 relative max-w-md mx-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text"
                  placeholder="Buscar palavra neste capítulo..."
                  className="w-full pl-10 pr-10 py-2 rounded-full border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all text-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-4">
              {filteredVerses.length > 0 ? (
                filteredVerses.map((verse) => (
                  <div
                    key={verse.verse}
                    id={`verse-${verse.verse}`}
                    className="flex gap-3 md:gap-5 group hover:bg-slate-50 p-3 -mx-3 rounded-lg transition-colors duration-300 relative"
                  >
                    <div className="flex flex-col items-center gap-2 pt-1 min-w-[30px]">
                      <span className="text-primary-500 font-bold text-sm select-none font-sans opacity-60 group-hover:opacity-100 transition-opacity">
                        {verse.verse}
                      </span>
                      <button
                        onClick={() => copyToClipboard(verse.text, verse.verse)}
                        className="text-slate-300 hover:text-primary-600 opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Copiar Versículo"
                      >
                        {copiedVerse === verse.verse ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                      </button>
                    </div>
                    <p
                      className="text-slate-800 leading-relaxed font-serif transition-all"
                      style={{ fontSize: `${fontSize}px`, lineHeight: '1.6' }}
                    >
                      {highlightText(verse.text, searchTerm)}
                    </p>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 text-slate-400">
                  <p>Nenhum versículo encontrado com o termo "{searchTerm}" neste capítulo.</p>
                  <button
                    onClick={() => setSearchTerm('')}
                    className="mt-2 text-primary-600 hover:underline font-medium text-sm"
                  >
                    Limpar busca
                  </button>
                </div>
              )}
            </div>

            <div className="mt-12 pt-8 border-t border-slate-100 flex justify-between">
              <button
                onClick={handlePrevChapter}
                className="text-slate-500 hover:text-primary-600 font-medium flex items-center gap-2 transition-all disabled:opacity-0 px-4 py-2 rounded-lg hover:bg-slate-50"
                disabled={currentBook.name === 'Gênesis' && chapter === 1}
              >
                <ChevronLeft size={20} /> Anterior
              </button>
              <button
                onClick={handleNextChapter}
                className="text-slate-500 hover:text-primary-600 font-medium flex items-center gap-2 transition-all disabled:opacity-0 px-4 py-2 rounded-lg hover:bg-slate-50 text-right"
                disabled={currentBook.name === 'Apocalipse' && chapter === 22}
              >
                <span className="flex flex-col items-end">
                  <span>Próximo</span>
                  {chapter === currentBook.chapters && getNextBookName() && (
                    <span className="text-xs text-primary-500 font-bold">Ir para {getNextBookName()}</span>
                  )}
                </span>
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};