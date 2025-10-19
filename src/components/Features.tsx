import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Puzzle, Award } from 'lucide-react';

const featuresData = [
  {
    icon: <BookOpen size={40} className="text-brand-orange" />,
    title: '5 Misi Pancasila',
    description: 'Jelajahi 5 wilayah unik yang masing-masing mengajarkan nilai dari setiap sila Pancasila.',
  },
  {
    icon: <Puzzle size={40} className="text-brand-orange" />,
    title: 'Kuis Edukatif',
    description: 'Uji pemahamanmu di akhir setiap level dengan kuis interaktif yang seru dan menantang.',
  },
  {
    icon: <Award size={40} className="text-brand-orange" />,
    title: 'Pencapaian & Hadiah',
    description: 'Kumpulkan bintang "Pancasila Power" dan buka pencapaian keren seperti "Pejuang Ketuhanan".',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-brand-light">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark">Fitur Utama</h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {featuresData.map((feature, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="flex justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
