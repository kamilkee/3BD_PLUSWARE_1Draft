import { motion } from 'framer-motion'

const services = [
  {
    id: '01',
    title: 'IT Consulting & Solutions',
    titleTH: 'ที่ปรึกษาและจัดหาอุปกรณ์ IT',
    desc: 'Comprehensive IT consulting, procurement of equipment, and infrastructure setup for government agencies.',
    descTH: 'ให้คำปรึกษาด้าน IT ครบวงจร จัดหาอุปกรณ์ และวางระบบโครงสร้างพื้นฐานสำหรับหน่วยงานรัฐ',
    icon: '🖥️',
    tags: ['Consulting', 'Procurement', 'Infrastructure'],
  },
  {
    id: '02',
    title: 'Software Development',
    titleTH: 'พัฒนาซอฟต์แวร์',
    desc: 'Custom software development for government and military organizations with highest security standards.',
    descTH: 'พัฒนาซอฟต์แวร์เฉพาะทางสำหรับหน่วยงานรัฐและทหาร ด้วยมาตรฐานความปลอดภัยสูงสุด',
    icon: '⚙️',
    tags: ['Custom Software', 'Web App', 'Mobile App'],
  },
  {
    id: '03',
    title: 'Training & Education',
    titleTH: 'ฝึกอบรมและพัฒนาบุคลากร',
    desc: 'Professional IT training programs designed for government personnel and military officers.',
    descTH: 'หลักสูตรฝึกอบรม IT เชิงวิชาชีพ ออกแบบสำหรับบุคลากรภาครัฐและเจ้าหน้าที่ทหาร',
    icon: '🎓',
    tags: ['IT Training', 'Certification', 'Workshop'],
  },
  {
    id: '04',
    title: 'Flight Simulator & Defense',
    titleTH: 'Flight Simulator และระบบกลาโหม',
    desc: 'Advanced flight simulator systems and defense technology solutions for Royal Thai Air Force.',
    descTH: 'ระบบ Flight Simulator ขั้นสูงและโซลูชันเทคโนโลยีกลาโหมสำหรับกองทัพอากาศไทย',
    icon: '✈️',
    tags: ['Flight Sim', 'Hardware', 'Defense Tech'],
  },
  {
    id: '05',
    title: 'Facility & Room Solutions',
    titleTH: 'ออกแบบและติดตั้งห้อง',
    desc: 'Complete room design and installation services including simulator rooms and training facilities.',
    descTH: 'บริการออกแบบและติดตั้งห้องครบวงจร ทั้งห้อง Simulator และห้องฝึกอบรม',
    icon: '🏢',
    tags: ['Room Design', 'Installation', 'Facility'],
  },
  {
    id: '06',
    title: 'Future Services',
    titleTH: 'บริการในอนาคต',
    desc: 'We are continuously expanding our capabilities to serve you better. Stay tuned for upcoming services.',
    descTH: 'เรากำลังขยายขีดความสามารถอย่างต่อเนื่อง เพื่อให้บริการที่ดียิ่งขึ้นในอนาคต',
    icon: '🚀',
    tags: ['Coming Soon'],
    comingSoon: true,
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50 dark:bg-bd-navy/50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-military tracking-widest text-bd-red uppercase text-sm mb-3">
            Our Services · บริการของเรา
          </p>
          <h2 className="font-heading font-black text-4xl md:text-5xl dark:text-white mb-6">
            บริการ<span className="text-bd-red">ครบวงจร</span>
          </h2>
          <p className="font-body text-bd-gray max-w-xl mx-auto">
            เราให้บริการด้านเทคโนโลยีสารสนเทศครบวงจร
            สำหรับภาครัฐและการทหาร
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`group p-8 border transition-all duration-300 cursor-pointer
              ${service.comingSoon
                ? 'border-dashed border-bd-gray/30 dark:border-bd-white/10'
                : 'border-bd-gray/20 dark:border-bd-white/10 hover:border-bd-red'
              } bg-white dark:bg-bd-navy hover:shadow-lg hover:shadow-bd-red/5`}
            >
              {/* Number + Icon */}
              <div className="flex items-start justify-between mb-6">
                <span className="font-military text-5xl text-bd-gray/20 dark:text-white/10 font-bold">
                  {service.id}
                </span>
                <span className="text-3xl">{service.icon}</span>
              </div>

              {/* Title */}
              <h3 className="font-heading font-bold text-lg dark:text-white mb-1 
              group-hover:text-bd-red transition-colors duration-300">
                {service.title}
              </h3>
              <p className="font-military text-xs text-bd-gray tracking-wider mb-4">
                {service.titleTH}
              </p>

              {/* Description */}
              <p className="font-body text-sm text-bd-gray leading-relaxed mb-6">
                {service.descTH}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {service.tags.map(tag => (
                  <span key={tag}
                    className="font-military text-xs px-2 py-1 
                    bg-bd-blue/10 dark:bg-bd-white/5 
                    text-bd-blue dark:text-bd-white/50 
                    tracking-wider uppercase">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Coming Soon Badge */}
              {service.comingSoon && (
                <div className="mt-4 inline-block">
                  <span className="font-military text-xs tracking-widest text-bd-red uppercase 
                  border border-bd-red px-3 py-1">
                    Coming Soon
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}