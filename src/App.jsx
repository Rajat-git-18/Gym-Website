import { motion } from 'framer-motion'

const navLinks = ['Home', 'Programs', 'Trainers', 'Pricing', 'Contact']

const programs = [
  {
    icon: '🏋️',
    title: 'Strength Training',
    desc: 'Build muscle and increase power with expert guidance and proven progression.',
  },
  {
    icon: '🏃',
    title: 'Cardio Fitness',
    desc: 'Boost stamina, burn fat, and improve conditioning with elite cardio sessions.',
  },
  {
    icon: '🧑‍🏫',
    title: 'Personal Training',
    desc: 'Train 1:1 with certified coaches focused on your exact transformation goals.',
  },
  {
    icon: '🔥',
    title: 'CrossFit',
    desc: 'Push performance with dynamic functional workouts in a high-energy environment.',
  },
]

const trainers = [
  {
    name: 'Alex Carter',
    specialty: 'Strength Coach',
    credibility: 'Certified Strength Coach | 7+ Years Experience',
    bio: 'Specializes in body recomposition and progressive overload plans.',
    image:
      'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Mia Johnson',
    specialty: 'HIIT Specialist',
    credibility: 'HIIT & Conditioning Expert | 6+ Years Experience',
    bio: 'Helps members improve stamina and conditioning with smart intensity.',
    image:
      'https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Ryan Walker',
    specialty: 'CrossFit Trainer',
    credibility: 'CrossFit Level 2 Coach | 8+ Years Experience',
    bio: 'Focuses on athletic performance, mobility, and injury-free training.',
    image:
      'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=700&q=80',
  },
]

const plans = [
  {
    name: 'Basic',
    price: '$39/mo',
    subtitle: 'Great for building consistency',
    features: ['Gym Access', 'Locker Room', '2 Group Classes / Week'],
  },
  {
    name: 'Pro',
    price: '$69/mo',
    subtitle: 'Perfect for serious transformation',
    features: ['All Basic Features', 'Unlimited Classes', '1 PT Session / Week'],
    highlight: true,
  },
  {
    name: 'Elite',
    price: '$99/mo',
    subtitle: 'Maximum support and accountability',
    features: ['All Pro Features', 'Nutrition Guidance', 'Priority Coaching'],
  },
]

const stats = [
  { number: '500+', label: 'Active Members' },
  { number: '5+', label: 'Years Experience' },
  { number: '20+', label: 'Expert Trainers' },
  { number: '1000+', label: 'Transformations' },
]

const testimonials = [
  {
    quote:
      'UrbanFit completely changed my lifestyle. The trainers are amazing and the environment keeps me motivated.',
    name: 'Rahul Sharma',
  },
  {
    quote: "Best gym experience I've ever had. Highly recommended!",
    name: 'Aman Verma',
  },
  {
    quote: 'I lost 10kg in 3 months. The results are real!',
    name: 'Neha Kapoor',
  },
]

const galleryImages = [
  'https://images.unsplash.com/photo-1540496905036-5937c10647cc?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=700&q=80',
]

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

const ctaPrimary =
  'rounded-full bg-accent px-8 py-3.5 text-sm font-extrabold uppercase tracking-wide text-black transition duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(98,224,13,0.45)]'

function FadeInSection({ children, className = '', id }) {
  return (
    <motion.section
      id={id}
      className={className}
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {children}
    </motion.section>
  )
}

function App() {
  return (
    <div className="bg-[#0A0A0A] text-slate-100 selection:bg-accent selection:text-black">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#home" className="text-2xl font-extrabold tracking-wide text-accent">UrbanFit</a>
          <nav className="hidden gap-7 md:flex">
            {navLinks.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-semibold text-slate-300 transition hover:text-accent">
                {link}
              </a>
            ))}
          </nav>
          <a href="#pricing" className={ctaPrimary}>Join Now</a>
        </div>
      </header>

      <section
        id="home"
        className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-24 sm:px-6"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.76), rgba(0,0,0,.86)), url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-accent">Premium Training Experience</p>
          <h1 className="text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
            Transform Your Body. Build Real Strength.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-100 sm:text-lg">
            Train with expert coaches, world-class equipment, and a community that pushes you to your limits.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="#pricing" className={ctaPrimary}>Start Your Transformation</a>
            <a href="#programs" className="rounded-full border border-white/35 px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:scale-105 hover:border-accent hover:text-accent">
              View Programs
            </a>
          </div>
        </motion.div>
      </section>

      <FadeInSection id="programs" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-extrabold sm:text-4xl">Programs Built for Results</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((program) => (
            <motion.article
              key={program.title}
              whileHover={{ y: -8, scale: 1.02 }}
              className="rounded-2xl border border-white/10 bg-[#141414] p-6 shadow-[0_0_0_rgba(98,224,13,0)] transition hover:border-accent/40 hover:shadow-[0_0_24px_rgba(98,224,13,0.18)]"
            >
              <div className="mb-4 text-3xl">{program.icon}</div>
              <h3 className="text-xl font-bold">{program.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{program.desc}</p>
            </motion.article>
          ))}
        </div>
      </FadeInSection>

      <FadeInSection className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 border-y border-white/10 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl font-black text-accent">{stat.number}</p>
              <p className="mt-2 text-sm uppercase tracking-wider text-slate-300">{stat.label}</p>
            </div>
          ))}
        </div>
      </FadeInSection>

      <FadeInSection id="trainers" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-extrabold sm:text-4xl">Meet Our Expert Trainers</h2>
        <div className="mt-10 grid gap-7 md:grid-cols-3">
          {trainers.map((trainer) => (
            <article key={trainer.name} className="overflow-hidden rounded-2xl border border-white/10 bg-[#121212]">
              <div className="overflow-hidden">
                <motion.img
                  whileHover={{ scale: 1.06 }}
                  src={trainer.image}
                  alt={trainer.name}
                  className="h-64 w-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold">{trainer.name}</h3>
                <p className="mt-1 text-sm font-semibold text-accent">{trainer.specialty}</p>
                <p className="mt-2 text-xs uppercase tracking-wide text-slate-400">{trainer.credibility}</p>
                <p className="mt-3 text-sm text-slate-300">{trainer.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </FadeInSection>

      <FadeInSection id="pricing" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-extrabold sm:text-4xl">Flexible Membership Plans</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              whileHover={{ scale: plan.highlight ? 1.04 : 1.02 }}
              className={`rounded-2xl border p-7 ${
                plan.highlight ? 'relative scale-[1.02] border-accent bg-accent/10 shadow-[0_0_30px_rgba(98,224,13,0.2)]' : 'border-white/10 bg-[#121212]'
              }`}
            >
              {plan.highlight && (
                <span className="absolute -top-3 right-6 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-black">
                  Most Popular
                </span>
              )}
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">{plan.name}</p>
              <p className="mt-2 text-4xl font-black text-white">{plan.price}</p>
              <p className="mt-2 text-sm text-slate-300">{plan.subtitle}</p>
              {plan.highlight && <p className="mt-2 text-sm font-semibold text-accent">Limited seats available</p>}
              <ul className="mt-5 space-y-2 text-sm text-slate-300">
                {plan.features.map((feature) => <li key={feature}>- {feature}</li>)}
              </ul>
              <button type="button" className={`mt-8 w-full ${ctaPrimary}`}>
                Join Now
              </button>
            </motion.div>
          ))}
        </div>
      </FadeInSection>

      <FadeInSection className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-extrabold sm:text-4xl">What Members Say</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <motion.article
              key={item.name}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-white/10 bg-[#121212] p-6 transition hover:border-accent/40"
            >
              <p className="text-accent">★★★★★</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">"{item.quote}"</p>
              <p className="mt-5 text-sm font-bold text-white">- {item.name}</p>
            </motion.article>
          ))}
        </div>
      </FadeInSection>

      <FadeInSection className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-extrabold sm:text-4xl">Member Transformations</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {galleryImages.map((image, index) => (
            <div key={image} className="group overflow-hidden rounded-xl border border-white/10">
              <img
                src={image}
                alt={`Transformation ${index + 1}`}
                className="h-60 w-full object-cover contrast-125 transition duration-300 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </FadeInSection>

      <FadeInSection className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="rounded-3xl border border-accent/30 bg-gradient-to-r from-accent/30 to-[#162906] px-6 py-14 text-center">
          <h2 className="text-3xl font-black sm:text-4xl">Ready to Start Your Fitness Journey?</h2>
          <a href="#pricing" className={`mt-6 inline-block ${ctaPrimary}`}>Join UrbanFit Today</a>
        </div>
      </FadeInSection>

      <FadeInSection id="contact" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold sm:text-4xl">Contact UrbanFit Gym</h2>
            <p className="mt-4 text-slate-300">Visit us at 123 Power Street, Downtown Fitness District, New York.</p>
            <p className="mt-2 text-slate-300">Open daily: 5:00 AM - 11:00 PM</p>
          </div>
          <form className="space-y-4 rounded-2xl border border-white/10 bg-[#121212] p-6">
            <input type="text" placeholder="Name" className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-3 text-white placeholder:text-slate-400 focus:border-accent focus:outline-none" />
            <input type="email" placeholder="Email" className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-3 text-white placeholder:text-slate-400 focus:border-accent focus:outline-none" />
            <textarea rows="4" placeholder="Message" className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-3 text-white placeholder:text-slate-400 focus:border-accent focus:outline-none" />
            <button type="submit" className="w-full rounded-full bg-accent px-6 py-3 font-bold text-black transition hover:scale-[1.02]">Send Message</button>
          </form>
        </div>
      </FadeInSection>

      <footer className="border-t border-white/10 bg-black px-4 py-10 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-2xl font-extrabold text-accent">UrbanFit</p>
            <p className="mt-2 max-w-sm text-sm text-slate-400">
              Helping you build strength, confidence, and discipline.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-slate-300">
            {navLinks.map((link) => <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-accent">{link}</a>)}
          </div>
          <div className="text-sm text-slate-400 md:text-right">
            <p>contact@urbanfitgym.com</p>
            <p>+1 (555) 909-0101</p>
            <div className="mt-2 flex gap-3 md:justify-end">
              <a href="#home" className="text-lg hover:text-accent" aria-label="Instagram">◉</a>
              <a href="#home" className="text-lg hover:text-accent" aria-label="Facebook">◍</a>
              <a href="#home" className="text-lg hover:text-accent" aria-label="YouTube">◎</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
