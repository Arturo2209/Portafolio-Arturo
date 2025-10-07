'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Github, Users, Calendar, Database, Code } from 'lucide-react';
import { SiLaravel, SiReact, SiMysql, SiPhp, SiDjango } from 'react-icons/si';

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const projects = [
    {
      id: 1,
      title: 'Thesia',
      subtitle: 'Plataforma de Asesoría de Tesis',
      description: 'Una plataforma web innovadora diseñada para estudiantes que optimiza y mejora la comunicación entre alumnos y asesores en el proceso de desarrollo de tesis. Facilita la correcta asesoría académica mediante herramientas de gestión y seguimiento.',
      longDescription: 'Thesia es mi proyecto de tesis que aborda un problema real en la educación superior: la falta de comunicación efectiva entre estudiantes y asesores durante el proceso de desarrollo de tesis. La plataforma incluye sistema de usuarios, chat en tiempo real, gestión de documentos, calendario de reuniones y panel de administración.',
      technologies: [
        { name: 'Laravel', icon: SiLaravel, color: '#FF2D20' },
        { name: 'React', icon: SiReact, color: '#61DAFB' },
        { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
        { name: 'PHP', icon: SiPhp, color: '#777BB4' },
      ],
      features: [
        'Sistema de autenticación y roles',
        'Chat en tiempo real entre estudiante-asesor',
        'Gestión de documentos y versiones',
        'Calendario de reuniones integrado',
        'Panel de administración completo',
        'Notificaciones push',
        'Dashboard con métricas',
        'Sistema de comentarios en documentos'
      ],
      status: 'En Desarrollo',
      timeline: '2024 - Presente',
      category: 'Proyecto de Tesis',
      image: '/api/placeholder/600/400',
      demoUrl: '#',
      githubUrl: '#',
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          {/* Section Title */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Mis <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">Proyectos</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Soluciones tecnológicas que he desarrollado para resolver problemas reales
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto mt-6"></div>
          </motion.div>

          {/* Projects */}
          <div className="space-y-20">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 100 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
                transition={{ duration: 0.8, delay: index * 0.3 }}
                className="group"
              >
                <div className="bg-black rounded-2xl border border-gray-800 overflow-hidden hover:border-gray-700 transition-all duration-500">
                  <div className="grid lg:grid-cols-2 gap-0">
                    {/* Project Image */}
                    <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 to-purple-700 lg:order-1">
                      <div className="aspect-video lg:aspect-square flex items-center justify-center">
                        <div className="text-center text-white p-8">
                          <Database size={64} className="mx-auto mb-4 opacity-50" />
                          <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                          <p className="text-blue-200">{project.subtitle}</p>
                        </div>
                      </div>
                      
                      {/* Overlay with quick actions */}
                      <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="flex space-x-4">
                          <motion.a
                            href={project.demoUrl}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-white bg-opacity-20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-opacity-30 transition-all"
                          >
                            <ExternalLink size={20} />
                          </motion.a>
                          <motion.a
                            href={project.githubUrl}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-white bg-opacity-20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-opacity-30 transition-all"
                          >
                            <Github size={20} />
                          </motion.a>
                        </div>
                      </div>
                    </div>

                    {/* Project Info */}
                    <div className="p-8 lg:p-12 lg:order-2">
                      <div className="space-y-6">
                        {/* Header */}
                        <div>
                          <div className="flex items-center space-x-3 mb-3">
                            <span className="bg-blue-500/20 text-blue-400 text-sm px-3 py-1 rounded-full border border-blue-500/30">
                              {project.category}
                            </span>
                            <span className="bg-green-500/20 text-green-400 text-sm px-3 py-1 rounded-full border border-green-500/30">
                              {project.status}
                            </span>
                          </div>
                          <h3 className="text-3xl font-bold text-white mb-2">{project.title}</h3>
                          <p className="text-blue-400 text-lg font-medium">{project.subtitle}</p>
                        </div>

                        {/* Description */}
                        <div className="space-y-4">
                          <p className="text-gray-300 leading-relaxed">
                            {project.description}
                          </p>
                          <p className="text-gray-400 text-sm leading-relaxed">
                            {project.longDescription}
                          </p>
                        </div>

                        {/* Technologies */}
                        <div>
                          <h4 className="text-white font-semibold mb-3 flex items-center">
                            <Code size={18} className="mr-2" />
                            Tecnologías Utilizadas
                          </h4>
                          <div className="flex flex-wrap gap-3">
                            {project.technologies.map((tech) => {
                              const IconComponent = tech.icon;
                              return (
                                <motion.div
                                  key={tech.name}
                                  whileHover={{ scale: 1.05, y: -2 }}
                                  className="flex items-center space-x-2 bg-gray-800 px-3 py-2 rounded-lg border border-gray-700 hover:border-gray-600 transition-colors"
                                >
                                  <IconComponent size={16} style={{ color: tech.color }} />
                                  <span className="text-gray-300 text-sm font-medium">{tech.name}</span>
                                </motion.div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Features */}
                        <div>
                          <h4 className="text-white font-semibold mb-3 flex items-center">
                            <Users size={18} className="mr-2" />
                            Características Principales
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {project.features.map((feature, idx) => (
                              <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                                transition={{ duration: 0.5, delay: 0.8 + idx * 0.1 }}
                                className="flex items-center space-x-2 text-gray-300 text-sm"
                              >
                                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full flex-shrink-0" />
                                <span>{feature}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        {/* Timeline */}
                        <div className="flex items-center space-x-4 pt-4 border-t border-gray-800">
                          <div className="flex items-center space-x-2 text-gray-400">
                            <Calendar size={16} />
                            <span className="text-sm">{project.timeline}</span>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex space-x-4 pt-2">
                          <motion.a
                            href={project.demoUrl}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-center py-3 px-6 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
                          >
                            Ver Demo
                          </motion.a>
                          <motion.a
                            href={project.githubUrl}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="flex-1 border-2 border-gray-600 text-gray-300 text-center py-3 px-6 rounded-lg font-semibold hover:border-white hover:text-white transition-all duration-300"
                          >
                            Ver Código
                          </motion.a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* More Projects Coming Soon */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="text-center mt-16"
          >
            <div className="bg-gradient-to-r from-blue-500/10 to-purple-600/10 rounded-2xl p-8 border border-blue-500/20">
              <h3 className="text-2xl font-bold text-white mb-4">Más Proyectos en Camino</h3>
              <p className="text-gray-400 mb-6">
                Estoy trabajando constantemente en nuevos proyectos innovadores. 
                ¡Mantente atento para ver las próximas soluciones!
              </p>
              <motion.a
                href="https://www.linkedin.com/in/arturo-bullon-708361339/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
              >
                <span>Sígueme en LinkedIn</span>
                <ExternalLink size={16} />
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;