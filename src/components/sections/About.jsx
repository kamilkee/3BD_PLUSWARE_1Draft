import { motion } from 'framer-motion'

const stats = [
  { number: '10+', label: 'ปีประสบการณ์', en: 'Years Experience' },
  { number: '50+', label: 'โครงการสำเร็จ', en: 'Projects Completed' },
  { number: '20+', label: 'หน่วยงานรัฐ', en: 'Government Clients' },
  { number: '100%', label: 'ความพึงพอใจ', en: 'Client Satisfaction' },
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-white dark:bg-bd-navy">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-military tracking-widest text-bd-red uppercase text-sm mb-3">
            About Us · เกี่ยวกับเรา
          </p>
          <h2 className="font-heading font-black text-4xl md:text-5xl dark:text-white mb-6">
            ผู้นำด้านเทคโนโลยี<br/>
            <span className="text-bd-red">เพื่อความมั่นคง</span>
          </h2>
          <p className="font-body text-bd-gray max-w-2xl mx-auto leading-relaxed">
            3BD PLUSWARE คือบริษัทที่ปรึกษาและพัฒนาเทคโนโลยีสารสนเทศ
            มุ่งเน้นการให้บริการแก่หน่วยงานภาครัฐและองค์กรทหาร
            ด้วยมาตรฐานระดับสากลและความเชี่ยวชาญเฉพาะด้าน
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">

          {/* Left — Image Placeholder */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-video bg-gradient-to-br from-bd-blue to-bd-navy rounded-sm 
            flex items-center justify-center border border-bd-red/30 relative overflow-hidden">
              {/* Grid Pattern */}
              <div className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                                   linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
                  backgroundSize: '30px 30px'
                }}
              />
              <div className="text-center z-10">
                <div className="w-20 h-20 rounded-full border-4 border-bd-red bg-bd-blue 
                flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-heading font-black text-xl">3BD</span>
                </div>
                <p className="font-military text-white/60 tracking-widest text-sm uppercase">
                  Company Photo
                </p>
              </div>
              {/* Corner Decorations */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-bd-red"/>
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-bd-red"/>
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-bd-red"/>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-bd-red"/>
            </div>
          </motion.div>

          {/* Right — Content */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="font-heading font-bold text-2xl dark:text-white mb-6">
              เชี่ยวชาญด้านเทคโนโลยีกลาโหม
            </h3>
            <div className="space-y-4 text-bd-gray leading-relaxed">
              <p>บริษัทของเราให้บริการครบวงจรด้าน IT สำหรับภาครัฐและการทหาร 
              ตั้งแต่การให้คำปรึกษา การออกแบบระบบ ไปจนถึงการพัฒนาซอฟต์แวร์เฉพาะทาง</p>
              <p>เรามีประสบการณ์ในการดำเนินโครงการขนาดใหญ่ อาทิ 
              ระบบ Flight Simulator สำหรับกองทัพอากาศ และระบบอุปกรณ์ IT สำหรับกองทัพบก</p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-6">
              {['IT Consulting', 'Defense Tech', 'Flight Simulator', 'Software Dev', 'Training'].map(tag => (
                <span key={tag}
                  className="font-military text-xs tracking-wider px-3 py-1 
                  border border-bd-blue text-bd-blue dark:border-bd-white/30 dark:text-bd-white/60 uppercase">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 border border-bd-gray/20 dark:border-bd-white/10
              hover:border-bd-red transition-colors duration-300"
            >
              <p className="font-heading font-black text-4xl text-bd-red mb-1">{stat.number}</p>
              <p className="font-military tracking-wider text-sm dark:text-bd-white uppercase">{stat.label}</p>
              <p className="font-body text-xs text-bd-gray mt-1">{stat.en}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}