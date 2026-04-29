import { motion } from 'framer-motion'

const navLinks = ['Home', 'Programs', 'Trainers', 'Pricing', 'Contact']

const programs = [
  { icon: '🏋️', title: 'Strength Training', desc: 'Build muscle and maximize power with guided lifting programs.' },
  { icon: '🏃', title: 'Cardio Fitness', desc: 'Burn calories and improve endurance with high-intensity cardio.' },
  { icon: '🧑‍🏫', title: 'Personal Training', desc: 'Get custom plans and 1:1 expert coaching for faster progress.' },
  { icon: '🔥', title: 'CrossFit', desc: 'Train with dynamic functional workouts that challenge your limits.' },
]

const trainers = [
  {
    name: 'Alex Carter',
    specialty: 'Strength Coach',
    bio: 'Specializes in body recomposition and progressive overload plans.',
    image:
      'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Mia Johnson',
    specialty: 'HIIT Specialist',
    bio: 'Helps members improve stamina and conditioning with smart intensity.',
    image:
      'https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Ryan Walker',
    specialty: 'CrossFit Trainer',
    bio: 'Focuses on athletic performance, mobility, and injury-free training.',
    image:
      'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=700&q=80',
  },
]

const plans = [
  { name: 'Basic', price: '$39/mo', features: ['Gym Access', 'Locker Room', '2 Group Classes / Week'] },
  { name: 'Pro', price: '$69/mo', features: ['All Basic Features', 'Unlimited Classes', '1 PT Session / Week'], highlight: true },
  { name: 'Elite', price: '$99/mo', features: ['All Pro Features', 'Nutrition Guidance', 'Priority Coaching'] },
]

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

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
    <div className="bg-[#0A0A0A] text-slate-100">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#home" className="text-2xl font-extrabold tracking-wide text-accent">FitZone</a>
          <nav className="hidden gap-7 md:flex">
            {navLinks.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-semibold text-slate-300 transition hover:text-accent">
                {link}
              </a>
            ))}
          </nav>
          <a href="#contact" className="rounded-full bg-accent px-5 py-2 text-sm font-bold text-black transition hover:scale-105">Join Now</a>
        </div>
      </header>

      <section
        id="home"
        className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-24 sm:px-6"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.72), rgba(0,0,0,.82)), url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1500&q=80')",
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
            Transform Your Body. Build Your Strength.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-slate-200 sm:text-lg">
            Join FitZone and unlock your full potential with expert trainers and modern facilities.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="#pricing" className="rounded-full bg-accent px-7 py-3 font-bold text-black transition hover:scale-105">Get Started</a>
            <a href="#programs" className="rounded-full border border-white/30 px-7 py-3 font-semibold text-white transition hover:border-accent hover:text-accent">View Programs</a>
          </div>
        </motion.div>
      </section>

      <FadeInSection id="programs" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-extrabold sm:text-4xl">Programs Built for Results</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((program) => (
            <motion.article key={program.title} whileHover={{ scale: 1.04 }} className="rounded-2xl border border-white/10 bg-[#141414] p-6 transition">
              <div className="mb-4 text-3xl">{program.icon}</div>
              <h3 className="text-xl font-bold">{program.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{program.desc}</p>
            </motion.article>
          ))}
        </div>
      </FadeInSection>

      <FadeInSection id="trainers" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-extrabold sm:text-4xl">Meet Our Expert Trainers</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {trainers.map((trainer) => (
            <article key={trainer.name} className="overflow-hidden rounded-2xl border border-white/10 bg-[#121212]">
              <img src={trainer.image} alt={trainer.name} className="h-64 w-full object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-bold">{trainer.name}</h3>
                <p className="mt-1 text-sm font-semibold text-accent">{trainer.specialty}</p>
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
            <div
              key={plan.name}
              className={`rounded-2xl border p-7 ${plan.highlight ? 'border-accent bg-accent/10' : 'border-white/10 bg-[#121212]'}`}
            >
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">{plan.name}</p>
              <p className="mt-2 text-4xl font-black text-white">{plan.price}</p>
              <ul className="mt-5 space-y-2 text-sm text-slate-300">
                {plan.features.map((feature) => <li key={feature}>- {feature}</li>)}
              </ul>
              <button type="button" className={`mt-8 w-full rounded-full px-5 py-3 font-bold transition ${plan.highlight ? 'bg-accent text-black hover:scale-105' : 'bg-white text-black hover:bg-accent'}`}>
                Choose {plan.name}
              </button>
            </div>
          ))}
        </div>
      </FadeInSection>

      <FadeInSection className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-extrabold sm:text-4xl">Member Transformations</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            'https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1517130038641-a774d04afb3c?auto=format&fit=crop&w=600&q=80',
          ].map((image, index) => (
            <div key={image} className="group overflow-hidden rounded-xl">
              <img src={image} alt={`Transformation ${index + 1}`} className="h-56 w-full object-cover transition duration-300 group-hover:scale-110" />
            </div>
          ))}
        </div>
      </FadeInSection>

      <FadeInSection className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="rounded-3xl border border-accent/30 bg-gradient-to-r from-accent/25 to-accent/5 px-6 py-12 text-center">
          <h2 className="text-3xl font-black sm:text-4xl">Ready to Start Your Fitness Journey?</h2>
          <a href="#contact" className="mt-6 inline-block rounded-full bg-accent px-8 py-3 font-bold text-black transition hover:scale-105">Join Now</a>
        </div>
      </FadeInSection>

      <FadeInSection id="contact" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold sm:text-4xl">Contact FitZone</h2>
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
          <p className="text-2xl font-extrabold text-accent">FitZone</p>
          <div className="flex flex-wrap gap-4 text-sm text-slate-300">
            {navLinks.map((link) => <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-accent">{link}</a>)}
          </div>
          <div className="text-sm text-slate-400">
            <p>contact@fitzonegym.com</p>
            <p>@fitzonegym</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
