
import React from 'react';
import Assistant from './components/Assistant';
import { ServiceCardProps, ValueCardProps } from './types';

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, image, color, icon, delay }) => (
  <div className={`group ${color} p-8 rounded-[3rem] border-4 border-white shadow-xl relative transition-all duration-500 hover:-translate-y-2`}>
    <div className="mb-8 bg-white w-20 h-20 rounded-blob flex items-center justify-center text-primary border-4 border-primary/10 shadow-inner group-hover:rotate-12 transition-transform">
      <span className="material-symbols-outlined text-4xl">{icon}</span>
    </div>
    <h4 className="text-3xl font-black mb-6 text-slate-800">{title}</h4>
    <p className="text-slate-600 text-lg mb-8 leading-relaxed">{description}</p>
    <div className="aspect-square rounded-3xl overflow-hidden torn-edge border-4 border-white shadow-md bg-slate-100">
      <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
    </div>
  </div>
);

const ValueCard: React.FC<ValueCardProps> = ({ title, description, icon, color, isAlt }) => (
  <div className={`bg-white p-10 ${isAlt ? 'rounded-blob-alt' : 'rounded-blob'} flex flex-col items-center text-center shadow-lg border-2 ${color} transform hover:${isAlt ? 'rotate-3' : '-rotate-3'} transition-transform`}>
    <span className="material-symbols-outlined text-5xl text-primary mb-6">{icon}</span>
    <h5 className="text-2xl font-black mb-3">{title}</h5>
    <p className="text-slate-500 font-medium">{description}</p>
  </div>
);

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-white/60 backdrop-blur-md border-b-4 border-dashed border-primary/20">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="text-primary size-10 transform group-hover:scale-110 transition-transform">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                <path d="M12.45 4L12.9 6H18V14H14.55L14.1 12H6V18H4V4H12.45Z" />
              </svg>
            </div>
            <h1 className="text-2xl font-black tracking-tight text-primary">Santa Patrona</h1>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a className="text-lg font-bold hover:text-primary transition-colors text-slate-600" href="#servicios">Servicios</a>
            <a className="text-lg font-bold hover:text-primary transition-colors text-slate-600" href="#nosotros">Nosotros</a>
            <a className="text-lg font-bold hover:text-primary transition-colors text-slate-600" href="#valores">Valores</a>
            <button className="bg-primary hover:bg-red-600 text-white px-8 py-3 rounded-full text-lg font-black shadow-lg shadow-primary/20 transition-all transform hover:scale-105 active:scale-95">
              Contact Us
            </button>
          </nav>
          <div className="md:hidden">
            <span className="material-symbols-outlined text-4xl text-primary">menu</span>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative w-full pt-12 pb-24 px-6 overflow-hidden">
          <div className="absolute top-10 left-10 md:left-20 text-primary/10 floating pointer-events-none -z-10">
            <svg className="w-32 h-32 md:w-48 md:h-48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-1.1 0-2 .9-2 2v7c0 .6.4 1 1 1h1" />
              <circle cx="7" cy="17" r="2" />
              <path d="M9 17h6" />
              <circle cx="17" cy="17" r="2" />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center relative">
            <div className="lg:col-span-7 z-10">
              <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border-4 border-white transform lg:-rotate-1 relative">
                <div className="absolute -bottom-4 -right-4 w-full h-full bg-slate-200/40 rounded-[3rem] -z-10"></div>
                <span className="inline-block bg-primary text-white font-bold px-4 py-1 rounded-lg mb-8 text-sm transform -rotate-2">
                  Diseño de Autor Mexicano
                </span>
                <h2 className="text-5xl md:text-7xl font-black leading-tight mb-8 text-slate-800">
                  Donde la imaginación <br/>
                  <span className="text-primary italic relative">
                    toma forma
                    <span className="absolute left-0 -bottom-2 w-full border-b-4 border-dotted border-primary opacity-40"></span>
                  </span>
                </h2>
                <div className="w-full border-t border-dashed border-slate-200 pt-8 mb-10">
                  <p className="text-xl md:text-2xl font-medium text-slate-500 leading-relaxed">
                    Confeccionamos sueños para los momentos más especiales de tus hijos. Calidad artesanal para eventos escolares y festivales.
                  </p>
                </div>
                <button className="bg-primary text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-red-600 transition-all flex items-center justify-center gap-3 shadow-xl hover:shadow-primary/30 active:scale-95">
                  <span className="material-symbols-outlined">auto_fix</span>
                  Agendar Cita
                </button>
              </div>
            </div>
            
            <div className="lg:col-span-5 relative z-20">
              <div className="relative w-full aspect-square md:aspect-[4/5] rounded-[2rem] overflow-hidden border-8 border-white shadow-2xl floating ring-4 ring-blue-400/30">
                <img 
                  src="https://res.cloudinary.com/drbdhjoyx/image/upload/v1768963214/imagen_lkmb6v.png" 
                  className="w-full h-full object-cover transition-transform duration-1000"
                  alt="Tejido Artesanal"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-sky-blue/80 backdrop-blur-sm p-6 rounded-blob-alt border-4 border-white shadow-lg transform rotate-6 flex flex-col items-center justify-center min-w-[120px]">
                <p className="text-3xl font-black text-slate-800 leading-none">100%</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-primary mt-1 border-t border-primary/20 pt-1">Artesanal</p>
              </div>
            </div>
          </div>
        </section>

        {/* Essence Section */}
        <section className="py-24 bg-sky-blue/30 relative" id="nosotros">
          <div className="absolute top-0 left-0 w-full overflow-hidden leading-none rotate-180">
            <svg className="relative block w-full h-24" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
              <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#FEF9C3"></path>
            </svg>
          </div>
          <div className="max-w-7xl mx-auto px-6 mt-12">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="order-2 md:order-1 relative">
                <div className="aspect-[4/5] rounded-custom overflow-hidden shadow-2xl border-8 border-white transform rotate-3 bg-slate-200">
                  <img 
                    src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=800&auto=format&fit=crop"
                    className="w-full h-full object-cover"
                    alt="Embroidered detail"
                  />
                </div>
                <div className="absolute -top-10 -left-10 w-24 h-24 bg-primary rounded-2xl flex items-center justify-center text-white border-4 border-white shadow-xl rotate-[-15deg]">
                  <span className="material-symbols-outlined text-5xl">favorite</span>
                </div>
              </div>
              <div className="order-1 md:order-2 space-y-10">
                <div>
                  <h3 className="text-primary font-black uppercase tracking-widest text-sm mb-4 flex items-center gap-2">
                    <span className="h-[2px] w-12 bg-primary"></span> Nuestra Esencia
                  </h3>
                  <h2 className="text-4xl md:text-5xl font-black text-slate-800 leading-tight">Tradición en cada puntada para el orgullo de mamá</h2>
                </div>
                <p className="text-slate-600 text-xl leading-relaxed bg-white/40 p-6 rounded-3xl border-2 border-dashed border-white">
                  Entendemos el esfuerzo y el amor que pones en cada evento escolar de tus hijos. Por eso, en Santa Patrona, no solo hacemos ropa; creamos identidad y confianza a través del diseño.
                </p>
                <div className="grid grid-cols-1 gap-8">
                  <div className="flex gap-6 p-8 rounded-[2.5rem] bg-white shadow-lg transform -rotate-1 hover:rotate-0 transition-transform">
                    <div className="bg-soft-yellow p-4 rounded-full h-fit border-2 border-white shrink-0">
                      <span className="material-symbols-outlined text-primary text-4xl">palette</span>
                    </div>
                    <div>
                      <h4 className="text-2xl font-black mb-2 text-slate-800">Misión</h4>
                      <p className="text-slate-600 text-lg">Crear prendas únicas que capturen la imaginación y el orgullo de nuestra cultura.</p>
                    </div>
                  </div>
                  <div className="flex gap-6 p-8 rounded-[2.5rem] bg-white shadow-lg transform rotate-1 hover:rotate-0 transition-transform">
                    <div className="bg-mint-green p-4 rounded-full h-fit border-2 border-white shrink-0">
                      <span className="material-symbols-outlined text-primary text-4xl">child_care</span>
                    </div>
                    <div>
                      <h4 className="text-2xl font-black mb-2 text-slate-800">Visión</h4>
                      <p className="text-slate-600 text-lg">Ser el estudio de diseño referente para madres que buscan la mejor calidad artesanal.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-32 bg-paper-white" id="servicios">
          <div className="max-w-7xl mx-auto px-6 text-center mb-20">
            <h3 className="text-primary font-black uppercase tracking-widest text-lg mb-6">Nuestros Servicios</h3>
            <h2 className="text-5xl md:text-6xl font-black text-slate-800 mb-4">Especialistas en Detalles</h2>
            <div className="w-32 h-2 bg-primary mx-auto rounded-full mt-8"></div>
          </div>
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">
            <ServiceCard 
              title="Diseño de Autor"
              description="Piezas únicas diseñadas desde cero, personalizadas para la personalidad de tu hijo."
              image="https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=800&auto=format&fit=crop"
              color="bg-soft-yellow"
              icon="brush"
            />
            <ServiceCard 
              title="Confección de Excelencia"
              description="Calidad premium en cada costura. Utilizamos materiales de primera para garantizar comodidad."
              image="https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=800&auto=format&fit=crop"
              color="bg-mint-green"
              icon="padding"
            />
            <ServiceCard 
              title="Versatilidad Creativa"
              description="Desde uniformes impecables hasta disfraces. Nos adaptamos a cualquier requerimiento."
              image="https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=800&auto=format&fit=crop"
              color="bg-sky-blue"
              icon="diversity_1"
            />
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 relative overflow-hidden" id="valores">
          <div className="absolute inset-0 bg-primary/5 -skew-y-3 transform origin-right"></div>
          <div className="max-w-7xl mx-auto px-6 relative">
            <div className="text-center mb-20">
              <h3 className="text-primary font-black uppercase tracking-widest text-lg mb-4">Nuestros Valores</h3>
              <h2 className="text-5xl md:text-6xl font-black text-slate-800">Lo que nos hace únicos</h2>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              <ValueCard title="Innovación" description="Diseños modernos con raíces tradicionales." icon="rocket_launch" color="border-soft-yellow" />
              <ValueCard title="Calidad" description="Solo los mejores textiles para tus hijos." icon="verified_user" color="border-mint-green" isAlt />
              <ValueCard title="Compromiso" description="Entrega puntual para ese día especial." icon="handshake" color="border-sky-blue" />
              <ValueCard title="Identidad" description="Honramos nuestra herencia mexicana." icon="fingerprint" color="border-soft-yellow" isAlt />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white text-slate-800 py-24 border-t-8 border-dashed border-sky-blue">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16 pb-16">
          <div className="col-span-1">
            <div className="flex items-center gap-4 mb-8">
              <div className="text-primary size-10">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                  <path d="M12.45 4L12.9 6H18V14H14.55L14.1 12H6V18H4V4H12.45Z" />
                </svg>
              </div>
              <h4 className="text-2xl font-black text-primary">Santa Patrona</h4>
            </div>
            <p className="text-slate-500 text-lg leading-relaxed mb-8">
              Estudio de diseño y confección artesanal dedicado a crear piezas memorables para los más pequeños.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full bg-soft-yellow flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all shadow-sm">
                <span className="material-symbols-outlined">photo_camera</span>
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-mint-green flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all shadow-sm">
                <span className="material-symbols-outlined">public</span>
              </a>
            </div>
          </div>
          <div>
            <h5 className="text-xl font-black mb-8 text-primary uppercase tracking-wider">Estudio</h5>
            <ul className="space-y-4 text-lg font-bold text-slate-500">
              <li><a href="#" className="hover:text-primary transition-colors text-slate-500">Nosotros</a></li>
              <li><a href="#" className="hover:text-primary transition-colors text-slate-500">Proceso Artesanal</a></li>
              <li><a href="#" className="hover:text-primary transition-colors text-slate-500">Showroom</a></li>
              <li><a href="#" className="hover:text-primary transition-colors text-slate-500">Testimonios</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-xl font-black mb-8 text-primary uppercase tracking-wider">Servicios</h5>
            <ul className="space-y-4 text-lg font-bold text-slate-500">
              <li><a href="#" className="hover:text-primary transition-colors text-slate-500">Costumes Escolares</a></li>
              <li><a href="#" className="hover:text-primary transition-colors text-slate-500">Uniformes de Gala</a></li>
              <li><a href="#" className="hover:text-primary transition-colors text-slate-500">Diseño Personalizado</a></li>
              <li><a href="#" className="hover:text-primary transition-colors text-slate-500">Reparaciones Finas</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-xl font-black mb-8 text-primary uppercase tracking-wider">Ubicación</h5>
            <p className="text-lg font-medium text-slate-500 mb-6">
              Ciudad de México, México<br/>
              Colonia Roma Norte, CP 06700
            </p>
            <div className="aspect-video w-full rounded-3xl overflow-hidden shadow-lg bg-slate-200">
              <img 
                src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=800&auto=format&fit=crop" 
                className="w-full h-full object-cover"
                alt="Studio interior"
              />
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-sm font-black uppercase tracking-widest text-slate-400">
          <p>© 2024 Santa Patrona. Orgullosamente Mexicano.</p>
          <div className="flex gap-12">
            <a href="#" className="hover:text-primary transition-colors">Privacidad</a>
            <a href="#" className="hover:text-primary transition-colors">Términos</a>
          </div>
        </div>
      </footer>

      <a 
        href="#" 
        className="fixed bottom-10 right-10 bg-[#25D366] text-white p-5 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all z-50 flex items-center justify-center border-4 border-white"
      >
        <svg className="size-10" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"></path>
        </svg>
      </a>

      <Assistant />
    </div>
  );
};

export default App;
