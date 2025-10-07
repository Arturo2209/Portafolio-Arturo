'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { User, MapPin, Calendar, BookOpen } from 'lucide-react';
import Image from 'next/image';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Sobre <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">Mí</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto"></div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <motion.div variants={itemVariants} className="flex justify-center lg:justify-start">
              <div className="relative">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative w-80 h-80 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-500 to-purple-600 p-1"
                >
                  <div className="w-full h-full bg-gray-800 rounded-2xl flex items-center justify-center">
                    <User size={120} className="text-gray-600" />
                  </div>
                </motion.div>
                
                {/* Floating decorations */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-4 -right-4 w-16 h-16 border-4 border-blue-400 rounded-full opacity-20"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  className="absolute -bottom-4 -left-4 w-12 h-12 border-4 border-purple-400 rounded-full opacity-20"
                />
              </div>
            </motion.div>

            {/* Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">
                  Desarrollador Backend Apasionado
                </h3>
                
                <p className="text-gray-300 leading-relaxed">
                  Soy <span className="text-blue-400 font-semibold">Arturo Bullón</span>, estudiante de 
                  Diseño y Desarrollo de Software con experiencia en proyectos backend y un enfoque 
                  en construir soluciones seguras, escalables y centradas en el usuario.
                </p>

                <p className="text-gray-300 leading-relaxed">
                  Mi formación combina el diseño de bases de datos, el desarrollo de APIs y la 
                  integración con servicios en la nube, lo que me permite abordar proyectos desde 
                  una visión completa, considerando tanto la arquitectura técnica como la experiencia del usuario.
                </p>

                <p className="text-gray-300 leading-relaxed">
                  Me apasiona el desarrollo backend con <span className="text-purple-400 font-semibold">PHP, 
                  Laravel y Django</span>, así como la implementación de funcionalidades con 
                  <span className="text-blue-400 font-semibold"> React</span> en el frontend.
                </p>
              </div>

              {/* Info Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                <motion.div
                  whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(59, 130, 246, 0.2)" }}
                  className="bg-gray-800 rounded-lg p-4 border border-gray-700"
                >
                  <div className="flex items-center space-x-3">
                    <BookOpen className="text-blue-400" size={24} />
                    <div>
                      <h4 className="text-white font-semibold">Educación</h4>
                      <p className="text-gray-400 text-sm">Tecsup - Software Dev</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(168, 85, 247, 0.2)" }}
                  className="bg-gray-800 rounded-lg p-4 border border-gray-700"
                >
                  <div className="flex items-center space-x-3">
                    <MapPin className="text-purple-400" size={24} />
                    <div>
                      <h4 className="text-white font-semibold">Ubicación</h4>
                      <p className="text-gray-400 text-sm">Perú</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Goals */}
              <motion.div
                whileHover={{ scale: 1.01 }}
                className="bg-gradient-to-r from-blue-500/10 to-purple-600/10 rounded-lg p-6 border border-blue-500/20 mt-8"
              >
                <h4 className="text-xl font-semibold text-white mb-3">Mi Objetivo</h4>
                <p className="text-gray-300 leading-relaxed">
                  Seguir creciendo como desarrollador backend, aportando creatividad, 
                  innovación y compromiso en cada proyecto tecnológico que emprenda. 🚀
                </p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;