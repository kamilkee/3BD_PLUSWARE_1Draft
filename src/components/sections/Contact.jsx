import { useState } from 'react'
import { motion } from 'framer-motion'
import { sendContact } from '../../api/index.js'

const contactInfo = [
  {
    icon: '📍',
    label: 'ที่อยู่',
    labelEN: 'Address',
    value: 'กรุงเทพมหานคร ประเทศไทย',
  },
  {
    icon: '📞',
    label: 'โทรศัพท์',
    labelEN: 'Phone',
    value: '+66 XX-XXX-XXXX',
  },
  {
    icon: '📧',
    label: 'อีเมล',
    labelEN: 'Email',
    value: 'contact@3bdplusware.com',
  },
  {
    icon: '🕐',
    label: 'เวลาทำการ',
    labelEN: 'Working Hours',
    value: 'จันทร์ - ศุกร์ 08:00 - 17:00',
  },
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
  e.preventDefault()
  try {
    await sendContact(form)
    setSent(true)
    setTimeout(() => setSent(false), 3000)
    setForm({ name: '', email: '', phone: '', subject: '', message: '' })
  } catch (err) {
    console.error(err)
    alert('เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง')
  }
}

  return (
    <section id="contact" className="py-24 bg-gray-50 dark:bg-bd-navy/50">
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
            Contact Us · ติดต่อเรา
          </p>
          <h2 className="font-heading font-black text-4xl md:text-5xl dark:text-white mb-6">
            ติดต่อ<span className="text-bd-red">เรา</span>
          </h2>
          <p className="font-body text-bd-gray max-w-xl mx-auto">
            พร้อมให้บริการและตอบทุกคำถาม ติดต่อเราได้ทุกช่องทาง
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left — Contact Info */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="font-heading font-bold text-2xl dark:text-white mb-8">
              ข้อมูลติดต่อ
            </h3>

            <div className="space-y-6 mb-10">
              {contactInfo.map((info, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-bd-blue/10 dark:bg-bd-white/5 
                  border border-bd-blue/20 dark:border-bd-white/10
                  flex items-center justify-center flex-shrink-0 text-xl">
                    {info.icon}
                  </div>
                  <div>
                    <p className="font-military text-xs tracking-widest text-bd-red uppercase mb-1">
                      {info.label} · {info.labelEN}
                    </p>
                    <p className="font-body dark:text-bd-white">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="aspect-video bg-gradient-to-br from-bd-navy to-bd-blue 
            relative overflow-hidden border border-bd-gray/20">
              <div className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px),
                                   linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
                  backgroundSize: '30px 30px'
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-4xl mb-2 block">🗺️</span>
                  <p className="font-military text-white/50 text-xs tracking-widest uppercase">
                    Google Map
                  </p>
                </div>
              </div>
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-bd-red"/>
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-bd-red"/>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="font-heading font-bold text-2xl dark:text-white mb-8">
              ส่งข้อความถึงเรา
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Name + Phone */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-military text-xs tracking-widest text-bd-gray uppercase mb-2 block">
                    ชื่อ-นามสกุล *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="ชื่อของคุณ"
                    className="w-full px-4 py-3 border border-bd-gray/30 dark:border-bd-white/10
                    bg-white dark:bg-bd-navy/50 dark:text-white
                    font-body text-sm outline-none
                    focus:border-bd-red transition-colors duration-300"
                  />
                </div>
                <div>
                  <label className="font-military text-xs tracking-widest text-bd-gray uppercase mb-2 block">
                    เบอร์โทร
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="0XX-XXX-XXXX"
                    className="w-full px-4 py-3 border border-bd-gray/30 dark:border-bd-white/10
                    bg-white dark:bg-bd-navy/50 dark:text-white
                    font-body text-sm outline-none
                    focus:border-bd-red transition-colors duration-300"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="font-military text-xs tracking-widest text-bd-gray uppercase mb-2 block">
                  อีเมล *
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="email@example.com"
                  className="w-full px-4 py-3 border border-bd-gray/30 dark:border-bd-white/10
                  bg-white dark:bg-bd-navy/50 dark:text-white
                  font-body text-sm outline-none
                  focus:border-bd-red transition-colors duration-300"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="font-military text-xs tracking-widest text-bd-gray uppercase mb-2 block">
                  หัวข้อ *
                </label>
                <select
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-bd-gray/30 dark:border-bd-white/10
                  bg-white dark:bg-bd-navy/50 dark:text-white
                  font-body text-sm outline-none
                  focus:border-bd-red transition-colors duration-300"
                >
                  <option value="">เลือกหัวข้อ</option>
                  <option value="consulting">IT Consulting</option>
                  <option value="software">Software Development</option>
                  <option value="training">Training</option>
                  <option value="simulator">Flight Simulator</option>
                  <option value="facility">Facility & Room</option>
                  <option value="other">อื่นๆ</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="font-military text-xs tracking-widest text-bd-gray uppercase mb-2 block">
                  รายละเอียด *
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="รายละเอียดที่ต้องการติดต่อ..."
                  className="w-full px-4 py-3 border border-bd-gray/30 dark:border-bd-white/10
                  bg-white dark:bg-bd-navy/50 dark:text-white
                  font-body text-sm outline-none resize-none
                  focus:border-bd-red transition-colors duration-300"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full btn-primary text-center"
              >
                {sent ? '✅ ส่งสำเร็จแล้ว!' : 'ส่งข้อความ · Send Message'}
              </button>

            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}