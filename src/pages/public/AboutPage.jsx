import { motion } from 'framer-motion'
import {
  Award,
  Camera,
  CheckCircle2,
  Clock,
  Heart,
  Shield,
  Sparkles,
  Target,
  Users,
  Zap,
} from 'lucide-react'

const galleryImages = [
  'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1514996550219-62672472d03b?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=80',
]

const team = [
  {
    name: 'Dr. Riya Sharma',
    role: 'Chief Clinical Dietitian',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80',
    bio: '12+ years expertise in metabolic health and lifestyle nutrition.',
  },
  {
    name: 'Arjun Mehta',
    role: 'Sports Nutritionist',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80',
    bio: 'Specialist in athletic performance and recovery protocols.',
  },
  {
    name: 'Sarah Khan',
    role: 'Behavioral Coach',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=400&q=80',
    bio: 'Expert in habit formation and mindful eating practices.',
  },
]

const stats = [
  { label: 'Happy Clients', value: '5000+', icon: Users },
  { label: 'Years Experience', value: '15+', icon: Clock },
  { label: 'Certified Plans', value: '100%', icon: Award },
  { label: 'Expert Support', value: '24/7', icon: Zap },
]

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
}

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#fafcfd] dark:bg-slate-950">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="absolute inset-0 z-0 opacity-30">
          <div className="absolute -left-20 top-0 h-96 w-96 rounded-full bg-cyan-200 blur-3xl dark:bg-cyan-900/20" />
          <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-teal-200 blur-3xl dark:bg-teal-900/20" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div {...fadeUp}>
              <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 dark:bg-teal-900/30 dark:text-teal-400">
                <Sparkles size={14} /> Our Story
              </span>
              <h1 className="mt-6 text-4xl font-bold leading-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
                Redefining Nutrition for the <span className="text-teal-600">Modern World</span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                Founded with a mission to bridge the gap between clinical excellence and daily
                practicability. Ewya isn't just about diets; it's about a sustainable lifestyle
                transformation powered by science and empathy.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <button className="rounded-2xl bg-teal-600 px-8 py-4 font-bold text-white shadow-lg shadow-teal-600/20 transition-all hover:bg-teal-700 hover:shadow-xl">
                  Meet Our Experts
                </button>
                <button className="rounded-2xl border-2 border-slate-200 bg-white px-8 py-4 font-bold text-slate-700 transition-all hover:border-teal-200 hover:bg-teal-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                  Our Methodology
                </button>
              </div>
            </motion.div>

            <motion.div
              {...fadeUp}
              transition={{ delay: 0.2 }}
              className="relative aspect-square lg:aspect-auto lg:h-[500px]"
            >
              <div className="h-full overflow-hidden rounded-[3rem] border-8 border-white bg-white shadow-2xl dark:border-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=1600&q=80"
                  alt="Our clinical setting"
                  className="h-full w-full object-cover"
                />
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 rounded-3xl bg-white p-6 shadow-xl dark:bg-slate-900 sm:-bottom-10 sm:-left-10">
                <p className="text-3xl font-bold text-teal-600">15+</p>
                <p className="text-sm font-semibold text-slate-500">Years of Clinical Excellence</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                {...fadeUp}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 dark:bg-teal-900/20 dark:text-teal-400">
                  <stat.icon size={24} />
                </div>
                <p className="mt-4 text-3xl font-bold text-slate-900 dark:text-white">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2">
            <motion.div
              {...fadeUp}
              className="rounded-[2.5rem] bg-gradient-to-br from-teal-600 to-cyan-700 p-10 text-white shadow-2xl"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md">
                <Target size={28} />
              </div>
              <h2 className="mt-8 text-3xl font-bold">Our Mission</h2>
              <p className="mt-4 text-lg leading-relaxed text-teal-50">
                To empower individuals with scientific, personalized, and practical nutrition
                strategies that fit seamlessly into their modern lifestyles, fostering long-term
                health and vitality.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  'Evidence-based clinical protocols',
                  'Personalized habit tracking',
                  'Sustainable lifestyle integration',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-medium">
                    <CheckCircle2 size={18} className="text-teal-200" /> {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              {...fadeUp}
              transition={{ delay: 0.2 }}
              className="rounded-[2.5rem] bg-white p-10 shadow-xl ring-1 ring-slate-100 dark:bg-slate-900 dark:ring-slate-800"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 dark:bg-teal-900/20 dark:text-teal-400">
                <Heart size={28} />
              </div>
              <h2 className="mt-8 text-3xl font-bold text-slate-900 dark:text-white">Our Vision</h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                To be the global leader in digital nutrition care, recognized for transforming lives
                through a perfect blend of medical expertise, technology, and human empathy.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-6">
                <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
                  <p className="font-bold text-slate-900 dark:text-white">Quality</p>
                  <p className="text-xs text-slate-500">Uncompromising clinical standards</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
                  <p className="font-bold text-slate-900 dark:text-white">Empathy</p>
                  <p className="text-xs text-slate-500">Understanding your unique journey</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Expert Team Section */}
      <section className="bg-[#f1f5f9] py-20 dark:bg-slate-900/80 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
              Meet Our Medical Panel
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-600 dark:text-slate-400">
              Our team consists of registered dietitians, sports nutritionists, and behavioral
              experts dedicated to your health.
            </p>
          </motion.div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                {...fadeUp}
                transition={{ delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-[2.5rem] bg-white p-6 shadow-lg transition-all hover:-translate-y-2 dark:bg-slate-900"
              >
                <div className="relative aspect-square overflow-hidden rounded-3xl">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover grayscale transition-all group-hover:grayscale-0"
                  />
                </div>
                <div className="mt-6">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {member.name}
                  </h3>
                  <p className="text-sm font-bold text-teal-600">{member.role}</p>
                  <p className="mt-3 text-sm text-slate-500">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
                Inside Our Clinic
              </h2>
              <p className="mt-3 text-slate-600 dark:text-slate-400">
                A glimpse into our state-of-the-art facilities and consultation environment.
              </p>
            </div>
            <button className="flex items-center gap-2 rounded-2xl bg-slate-900 px-6 py-3 text-sm font-bold text-white dark:bg-white dark:text-slate-900">
              <Camera size={18} /> View Full Gallery
            </button>
          </motion.div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {galleryImages.map((src, i) => (
              <motion.div
                key={src}
                {...fadeUp}
                transition={{ delay: i * 0.1 }}
                className="group overflow-hidden rounded-3xl border-4 border-white shadow-xl dark:border-slate-800"
              >
                <img
                  src={src}
                  alt="Clinic Gallery"
                  className="h-64 w-full object-cover transition-all duration-500 group-hover:scale-110"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <motion.div
          {...fadeUp}
          className="relative overflow-hidden rounded-[3rem] bg-slate-900 px-8 py-16 text-center text-white shadow-2xl dark:bg-teal-900/30"
        >
          <div className="absolute inset-0 z-0 opacity-20">
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-teal-500 blur-3xl" />
            <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-cyan-500 blur-3xl" />
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold sm:text-4xl">Ready to transform your health?</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">
              Join thousands of clients who have found their perfect lifestyle with Ewya.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <button className="rounded-2xl bg-teal-600 px-10 py-4 font-bold transition-all hover:bg-teal-700">
                Book Consultation
              </button>
              <button className="rounded-2xl border-2 border-white/20 bg-white/10 px-10 py-4 font-bold backdrop-blur-md transition-all hover:bg-white/20">
                Contact Support
              </button>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  )
}
