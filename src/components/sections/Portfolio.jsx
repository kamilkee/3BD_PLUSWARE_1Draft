import { useState } from 'react'
import { motion } from 'framer-motion'

const projects = [
  {
    id: 1,
    title: 'Flight Simulator System',
    titleTH: 'ระบบ Flight Simulator',
    client: 'กองทัพอากาศไทย',
    category: 'Defense',
    year: '2024',
    desc: 'พัฒนาและติดตั้งระบบ Flight Simulator สำหรับฝึกนักบินกองทัพอากาศ',
    tags: ['Flight Sim', 'Hardware', 'Defense'],
    color: 'from-bd-navy to-bd-blue',
  },
  {
    id: 2,
    title: 'IT Infrastructure Setup',
    titleTH: 'วางระบบโครงสร้าง IT',
    client: 'กองทัพบกไทย',
    category: 'IT',
    year: '2023',
    desc: 'จัดหาและติดตั้งอุปกรณ์ IT ครบวงจรสำหรับหน่วยงานกองทัพบก',
    tags: ['Infrastructure', 'Procurement', 'IT'],
    color: 'from-bd-blue to-blue-800',
  },
  {
    id: 3,
    title: 'Training Room Installation',
    titleTH: 'ติดตั้งห้องฝึกอบรม',
    client: 'หน่วยงานรัฐบาล',
    category: 'Facility',
    year: '2023',
    desc: 'ออกแบบและติดตั้งห้องฝึกอบรมเทคโนโลยีสารสนเทศครบวงจร',
    tags: ['Room Design', 'Installation', 'Training'],
    color: 'from-slate-700 to-bd-navy',
  },
  {
    id: 4,
    title: 'Custom Software Development',
    titleTH: 'พัฒนาซอฟต์แวร์เฉพาะทาง',
    client: 'หน่วยงานรัฐ',
    category: 'Software',
    year: '2022',
    desc: 'พัฒนาระบบซอฟต์แวร์จัดการข้อมูลเฉพาะทางสำหรับหน่วยงานภาครัฐ',
    tags: ['Software', 'Custom Dev', 'Government'],
    color: 'from-bd-red/80 to-bd-navy',
  },
  {
    id: 5,
    title: 'Hardware Maintenance',
    titleTH: 'ซ่อมบำรุงระบบ Hardware',
    client: 'หน่วยงานทหาร',
    category: 'Defense',
    year: '2024',
    desc: 'บริการซ่อมบำรุงและดูแลรักษาระบบ Hardware สำหรับอุปกรณ์ทางการทหาร',
    tags: ['Hardware', 'Maintenance', 'Defense'],
    color: 'from-bd-navy to-slate-800',
  },
  {
    id: 6,
    title: 'IT Personnel Training',
    titleTH: 'ฝึกอบรมบุคลากร IT',
    client: 'หลายหน่วยงาน',
    category: 'Training',
    year: '2023',
    desc: 'จัดโปรแกรมฝึกอบรม IT เชิงวิชาชีพสำหรับบุคลากรภาครัฐและทหาร',
    tags: ['Training', 'Education', 'IT'],
    color: 'from-blue-900 to-bd-blue',
  },
]

const categories = ['All', 'Defense', 'IT', 'Software', 'Facility', 'Training']

export default function Portfolio() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All'
    ? projects
    : projects.filter(p => p.category === active)

  return (
    <section id="portfolio" className="py-24 bg-white dark:bg-bd-navy">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="font-military tracking-widest text-bd-red uppercase text-sm mb-3">
            Portfolio · ผลงาน
          </p>
          <h2 className="font-heading font-black text-4xl md:text-5xl dark:text-white mb-6">
            ผลงาน<span className="text-bd-red">ที่ผ่านมา</span>
          </h2>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`font-military text-xs tracking-widest uppercase px-5 py-2 
              border transition-all duration-300
              ${active === cat
                ? 'bg-bd-red border-bd-red text-white'
                : 'border-bd-gray/30 dark:border-bd-white/20 dark:text-white hover:border-bd-red hover:text-bd-red'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              {/* Image Placeholder */}
              <div className={`aspect-video bg-gradient-to-br ${project.color} 
              relative overflow-hidden mb-4`}>
                {/* Grid Pattern */}
                <div className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px),
                                     linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }}
                />
                {/* Corner Decorations */}
                <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-bd-red"/>
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-bd-red"/>

                {/* Year Badge */}
                <div className="absolute top-4 right-4">
                  <span className="font-military text-xs tracking-widest text-white/70 
                  bg-black/30 px-2 py-1">
                    {project.year}
                  </span>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-bd-red/0 group-hover:bg-bd-red/20 
                transition-all duration-300 flex items-center justify-center">
                  <span className="font-military text-white text-xs tracking-widest uppercase 
                  opacity-0 group-hover:opacity-100 transition-all duration-300">
                    View Project
                  </span>
                </div>

                {/* Center Content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="font-military text-white/20 text-xs tracking-widest uppercase">
                    {project.category}
                  </p>
                </div>
              </div>

              {/* Info */}
              <div>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-heading font-bold dark:text-white 
                  group-hover:text-bd-red transition-colors duration-300">
                    {project.titleTH}
                  </h3>
                </div>
                <p className="font-military text-xs text-bd-red tracking-wider mb-2">
                  {project.client}
                </p>
                <p className="font-body text-sm text-bd-gray mb-3">
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag}
                      className="font-military text-xs px-2 py-0.5 
                      border border-bd-gray/20 dark:border-bd-white/10 
                      text-bd-gray dark:text-bd-white/40 tracking-wider uppercase">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}