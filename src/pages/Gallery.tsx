import React from 'react';
import { useApp } from '../hooks/useApp';
import { OptimizedImage } from '../components/ui/OptimizedImage';
import { ArrowRight, ChevronLeft, ChevronRight, X, Image as ImageIcon } from 'lucide-react';

export const Gallery: React.FC = () => {
    const { albums } = useApp();
    const [selectedGalleryAlbum, setSelectedGalleryAlbum] = React.useState<any | null>(null);
    const [currentImageIndex, setCurrentImageIndex] = React.useState(0);

    const scrollRef = React.useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
            scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    };

    return (
        <div className="bg-white min-h-screen">
            {/* Header Section */}
            <section className="relative py-32 bg-emerald-950 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/40 to-emerald-950/20 z-10" />
                <div className="container mx-auto px-4 relative z-20 text-center">
                    <span className="inline-block px-4 py-1.5 bg-primary-500/20 backdrop-blur-md rounded-full text-primary-400 text-xs font-black uppercase tracking-[0.2em] mb-6 border border-primary-500/30">
                        Memórias e Momentos
                    </span>
                    <h1 className="text-5xl md:text-8xl font-black text-white mb-8 font-display italic tracking-tight">Nossa <span className="text-primary-500">Galeria</span></h1>
                    <p className="text-slate-300 max-w-2xl mx-auto text-xl font-medium leading-relaxed opacity-80">
                        Explore os momentos mais marcantes da nossa comunidade através de álbuns dedicados.
                    </p>
                </div>
            </section>

            {/* Albums Carousel Section */}
            <section className="py-24 bg-slate-50 overflow-hidden">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-end justify-between mb-12">
                        <div>
                            <h2 className="text-4xl font-black text-slate-900 uppercase italic tracking-tighter mb-2">Álbuns Recentes</h2>
                            <div className="h-1.5 w-24 bg-primary-500 rounded-full"></div>
                        </div>
                        {albums && albums.length > 3 && (
                            <div className="flex gap-4">
                                <button
                                    onClick={() => scroll('left')}
                                    className="p-4 rounded-full bg-white shadow-lg border border-slate-200 text-slate-600 hover:bg-primary-600 hover:text-white hover:border-primary-600 transition-all active:scale-90"
                                >
                                    <ChevronLeft size={24} />
                                </button>
                                <button
                                    onClick={() => scroll('right')}
                                    className="p-4 rounded-full bg-white shadow-lg border border-slate-200 text-slate-600 hover:bg-primary-600 hover:text-white hover:border-primary-600 transition-all active:scale-90"
                                >
                                    <ChevronRight size={24} />
                                </button>
                            </div>
                        )}
                    </div>

                    {albums && albums.length > 0 ? (
                        <div
                            ref={scrollRef}
                            className="flex gap-8 overflow-x-auto pb-12 snap-x snap-mandatory no-scrollbar"
                        >
                            {albums.map((album) => (
                                <div
                                    key={album.id}
                                    onClick={() => {
                                        setSelectedGalleryAlbum(album);
                                        setCurrentImageIndex(0);
                                    }}
                                    className="flex-shrink-0 w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.33rem)] snap-center group cursor-pointer"
                                >
                                    <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl transition-all duration-700 group-hover:-translate-y-4 group-hover:shadow-primary-900/30">
                                        {album.images && album.images.length > 0 ? (
                                            <OptimizedImage
                                                src={album.images[0].imageUrl}
                                                alt={album.title}
                                                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-slate-200">
                                                <ImageIcon className="text-slate-400" size={64} />
                                            </div>
                                        )}

                                        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-slate-900/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

                                        <div className="absolute top-8 left-8 z-20">
                                            <span className="px-4 py-2 bg-primary-600 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full shadow-lg">
                                                {album.images?.length || 0} Fotos
                                            </span>
                                        </div>

                                        <div className="absolute bottom-0 left-0 right-0 p-12 transform transition-all duration-700">
                                            <h3 className="text-4xl font-black text-white mb-4 group-hover:text-primary-400 transition-colors uppercase italic tracking-tighter leading-none">{album.title}</h3>
                                            <p className="text-slate-300 text-base font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 line-clamp-2">
                                                {album.description || "Clique para explorar este álbum."}
                                            </p>
                                            <div className="mt-8 flex items-center gap-3 text-primary-500 font-black uppercase tracking-widest text-xs opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100">
                                                Ver Álbum <ArrowRight size={16} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="py-20 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-200">
                            <ImageIcon className="mx-auto text-slate-200 mb-6" size={80} />
                            <h3 className="text-3xl font-black text-slate-900 mb-2 uppercase italic">Vazio por enquanto</h3>
                            <p className="text-slate-500 font-medium">Estamos preparando momentos incríveis para você.</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Enhanced Image Viewer Modal */}
            {selectedGalleryAlbum && (
                <div className="fixed inset-0 z-[100] bg-emerald-950/98 backdrop-blur-3xl flex flex-col items-center justify-center animate-in fade-in duration-500">
                    {/* Top Bar */}
                    <div className="absolute top-0 left-0 right-0 p-8 flex items-center justify-between z-50">
                        <div className="flex items-center gap-6">
                            <div className="h-12 w-12 rounded-2xl bg-primary-600 flex items-center justify-center text-white shadow-lg">
                                <ImageIcon size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-black text-white uppercase italic tracking-tighter">{selectedGalleryAlbum.title}</h3>
                                <p className="text-primary-400 text-xs font-black uppercase tracking-widest">Foto {currentImageIndex + 1} de {selectedGalleryAlbum.images.length}</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setSelectedGalleryAlbum(null)}
                            className="h-14 w-14 flex items-center justify-center text-white bg-white/10 rounded-full hover:bg-primary-600 transition-all active:scale-90 group"
                        >
                            <X size={32} className="group-hover:rotate-90 transition-transform duration-500" />
                        </button>
                    </div>

                    <div className="w-full h-full px-4 md:px-20 py-32 flex items-center justify-center relative">
                        {selectedGalleryAlbum.images.length > 1 && (
                            <>
                                <button
                                    onClick={() => setCurrentImageIndex(prev => prev === 0 ? selectedGalleryAlbum.images.length - 1 : prev - 1)}
                                    className="absolute left-4 md:left-12 z-40 h-20 w-20 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white hover:bg-primary-600 hover:border-primary-600 transition-all active:scale-90"
                                >
                                    <ChevronLeft size={48} />
                                </button>
                                <button
                                    onClick={() => setCurrentImageIndex(prev => (prev + 1) % selectedGalleryAlbum.images.length)}
                                    className="absolute right-4 md:right-12 z-40 h-20 w-20 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white hover:bg-primary-600 hover:border-primary-600 transition-all active:scale-90"
                                >
                                    <ChevronRight size={48} />
                                </button>
                            </>
                        )}

                        <div className="relative w-full h-full flex items-center justify-center p-4">
                            <div className="relative max-w-7xl max-h-full group/img">
                                <img
                                    src={selectedGalleryAlbum.images[currentImageIndex].imageUrl}
                                    alt={selectedGalleryAlbum.title}
                                    className="max-w-full max-h-[70vh] object-contain rounded-2xl shadow-[0_0_100px_rgba(31,211,141,0.2)] animate-in zoom-in-95 duration-700"
                                />
                                {selectedGalleryAlbum.description && (
                                    <div className="mt-8 text-center max-w-2xl mx-auto">
                                        <p className="text-slate-400 text-lg leading-relaxed italic">"{selectedGalleryAlbum.description}"</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Thumbnails Bar */}
                    {selectedGalleryAlbum.images.length > 1 && (
                        <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-emerald-950/80 to-transparent">
                            <div className="max-w-5xl mx-auto flex gap-4 overflow-x-auto pb-4 px-4 no-scrollbar items-center justify-center">
                                {selectedGalleryAlbum.images.map((img: any, idx: number) => (
                                    <button
                                        key={img.id}
                                        onClick={() => setCurrentImageIndex(idx)}
                                        className={`relative h-20 w-20 rounded-2xl overflow-hidden flex-shrink-0 transition-all duration-500 border-2 ${idx === currentImageIndex ? 'border-primary-500 scale-125 z-10 shadow-2xl shadow-primary-500/50' : 'border-white/10 opacity-40 hover:opacity-100 hover:scale-110'}`}
                                    >
                                        <img src={img.imageUrl} alt="" className="w-full h-full object-cover" />
                                        {idx === currentImageIndex && (
                                            <div className="absolute inset-0 bg-primary-500/20" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
