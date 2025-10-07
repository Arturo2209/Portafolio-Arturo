'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState, useEffect } from 'react';
import { 
  SiPhp, 
  SiLaravel, 
  SiDjango, 
  SiReact, 
  SiMysql, 
  SiPython, 
  SiJavascript, 
  SiGithub, 
  SiDocker,
  SiAmazon
} from 'react-icons/si';

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const skills = [
    { name: 'PHP', level: 85, icon: SiPhp, color: '#777BB4' },
    { name: 'Laravel', level: 90, icon: SiLaravel, color: '#FF2D20' },
    { name: 'Django', level: 80, icon: SiDjango, color: '#092E20' },
    { name: 'React', level: 75, icon: SiReact, color: '#61DAFB' },
    { name: 'MySQL', level: 85, icon: SiMysql, color: '#4479A1' },
    { name: 'Python', level: 80, icon: SiPython, color: '#3776AB' },
    { name: 'JavaScript', level: 75, icon: SiJavascript, color: '#F7DF1E' },
    { name: 'GitHub', level: 85, icon: SiGithub, color: '#181717' },
    { name: 'Docker', level: 70, icon: SiDocker, color: '#2496ED' },
    { name: 'AWS', level: 65, icon: SiAmazon, color: '#FF9900' },
  ];

  const categories = [
    {
      title: 'Backend Development',
      skills: ['PHP', 'Laravel', 'Django', 'Python'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Frontend Development',
      skills: ['React', 'JavaScript'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Database & Cloud',
      skills: ['MySQL', 'AWS', 'Docker'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Tools & Workflow',
      skills: ['GitHub'],
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section id="skills" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          {/* Section Title */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Mis <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">Habilidades</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Tecnologías y herramientas que domino para crear soluciones robustas y escalables
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto mt-6"></div>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8 mb-16">
            {skills.map((skill, index) => {
              const IconComponent = skill.icon;
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -50 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="bg-gray-900 rounded-xl p-6 border border-gray-800 hover:border-gray-700 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-gray-800">
                        <IconComponent size={24} style={{ color: skill.color }} />
                      </div>
                      <span className="text-white font-semibold text-lg">{skill.name}</span>
                    </div>
                    <span className="text-gray-400 font-medium">{skill.level}%</span>
                  </div>
                  
                  <div className="w-full bg-gray-800 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                      transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                      className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {categories.map((category, index) => (
              <motion.div
                key={category.title}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-gray-900 rounded-xl p-6 border border-gray-800 hover:border-gray-700 transition-all duration-300"
              >
                <div className={`h-1 w-full rounded-full bg-gradient-to-r ${category.color} mb-4`} />
                <h3 className="text-white font-bold text-lg mb-3">{category.title}</h3>
                <div className="space-y-2">
                  {category.skills.map((skillName) => {
                    const skill = skills.find(s => s.name === skillName);
                    const IconComponent = skill?.icon;
                    return (
                      <div key={skillName} className="flex items-center space-x-2">
                        {IconComponent && (
                          <IconComponent size={16} style={{ color: skill.color }} />
                        )}
                        <span className="text-gray-300 text-sm">{skillName}</span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Methodologies */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="mt-16 text-center"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Metodologías & Enfoques</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                'Metodologías Ágiles',
                'Control de Versiones',
                'Desarrollo Colaborativo',
                'Arquitectura Escalable',
                'Seguridad en Aplicaciones',
                'Experiencia de Usuario'
              ].map((methodology, index) => (
                <motion.span
                  key={methodology}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5, delay: 1.4 + index * 0.1 }}
                  className="bg-gradient-to-r from-blue-500/20 to-purple-600/20 text-white px-4 py-2 rounded-full border border-blue-500/30 hover:border-blue-400/50 transition-colors duration-300"
                >
                  {methodology}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;