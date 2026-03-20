import * as React from "react";
import {
  ArrowRight,
  Calendar,
  ExternalLink,
  GraduationCap,
  MapPin,
  Sparkles,
  Users,
  Facebook,
  Linkedin,
  Mail,
} from "lucide-react";
import { motion } from "framer-motion";
import SectionShell from "@/components/landing/SectionShell";
import { Badge, Button, Card, Input, Textarea } from "@/components/landing/ui";
import { cn } from "@/lib/utils";
import LoadingScreen from "@/components/LoadingScreen";
import TeamCarousel from "@/components/TeamCarousel";

function asset(name: string) {
  return new URL(`../../../.figma/image/${name}`, import.meta.url).toString();
}

function NavLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={cn(
        "text-sm font-semibold text-white/80 transition hover:text-white",
        className,
      )}
    >
      {children}
    </a>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -4 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <Card className="flex items-center gap-3 px-4 py-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#ee8d0b]/15 text-[#ee8d0b] ring-1 ring-inset ring-[#ee8d0b]/25">
          {icon}
        </div>
        <div className="min-w-0">
          <div className="text-lg font-extrabold leading-6 text-white">{value}</div>
          <div className="text-xs font-semibold text-white/60">{label}</div>
        </div>
      </Card>
    </motion.div>
  );
}

export default function LandingPage() {
  const navItems = [
    { label: "Home", href: "#top" },
    { label: "About", href: "#about" },
    { label: "Team", href: "#team" },
    { label: "Programs", href: "#programs" },
    { label: "Events", href: "#events" },
    { label: "Get Involved", href: "#get-involved" },
    { label: "Contact", href: "#contact" },
  ] as const;

  const [showContent, setShowContent] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 3500); // Match the total loading + day one screen duration

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <LoadingScreen />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showContent ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        id="top"
        className="min-h-screen bg-[#191919] text-white"
      >
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 top-24 h-80 w-80 rounded-full bg-[#ee8d0b]/20 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute -right-40 top-[520px] h-96 w-96 rounded-full bg-white/10 blur-[140px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute left-1/2 top-[980px] h-96 w-96 -translate-x-1/2 rounded-full bg-[#ee8d0b]/10 blur-[140px]"
        />
      </div>

      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="sticky top-0 z-50 border-b border-white/5 bg-[#0f0f10]/60 backdrop-blur"
      >
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-4 py-4">
          <motion.a
            href="#top"
            className="flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <img
              src={asset("mmyv0w7y-4n5msre.png")}
              alt="AWS Cloud Club - Spade"
              className="h-10 w-10 rounded-2xl object-cover"
            />
            <div className="leading-tight">
              <div className="text-sm font-extrabold tracking-tight">
                AWS Cloud
              </div>
              <div className="text-xs font-semibold text-white/65">
                Club - Spade
              </div>
            </div>
          </motion.a>

          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((item, i) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
              >
                <NavLink href={item.href}>
                  {item.label}
                </NavLink>
              </motion.div>
            ))}
          </nav>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="flex items-center gap-2"
          >
            <a href="#get-involved" className="hidden sm:block">
              <Button variant="secondary">Get Involved</Button>
            </a>
            <a href="#contact">
              <Button>
                Contact <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
          </motion.div>
        </div>
      </motion.header>

      <main>
        <section className="py-14">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="flex flex-wrap items-center gap-2"
              >
                <Badge>
                  <Sparkles className="h-3.5 w-3.5" />
                  Student Organization
                </Badge>
                <Badge className="bg-white/5 text-white ring-white/10">
                  Cloud + Community
                </Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="mt-5 text-4xl font-extrabold tracking-tight md:text-5xl"
              >
                It's Always Day One
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="mt-4 max-w-xl text-base leading-7 text-white/70"
              >
                AWS Cloud Club - Spade is a student community focused on
                hands-on learning, workshops, hackathons, and knowledge sharing.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="mt-7 flex flex-wrap items-center gap-3"
              >
                <a href="#programs">
                  <Button>
                    Explore Programs <ArrowRight className="h-4 w-4" />
                  </Button>
                </a>
                <a href="#events">
                  <Button variant="secondary">See Events</Button>
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3"
              >
                {[
                  { icon: <Users className="h-5 w-5" />, value: "Community", label: "Collaborative learning", delay: 0.8 },
                  { icon: <GraduationCap className="h-5 w-5" />, value: "Workshops", label: "Skills + mentorship", delay: 0.9 },
                  { icon: <Calendar className="h-5 w-5" />, value: "Hackathons", label: "Build real projects", delay: 1.0 },
                ].map((stat) => (
                  <motion.div
                    key={stat.value}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: stat.delay, duration: 0.5 }}
                  >
                    <Stat icon={stat.icon} value={stat.value} label={stat.label} />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="relative"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="overflow-hidden">
                  <div className="relative aspect-[4/3] w-full">
                    <img
                      src={asset("mmyv0w7x-5uzvwkp.png")}
                      alt="Community"
                      className="absolute inset-0 h-full w-full object-cover opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="text-sm font-semibold text-white/70">
                        Hands-on learning
                      </div>
                      <div className="mt-1 text-xl font-extrabold">
                        Training, networking, and events
                      </div>
                      <p className="mt-2 text-sm leading-6 text-white/70">
                        Build confidence through guided sessions and real-world
                        challenges.
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
              <motion.img
                initial={{ opacity: 0, rotate: 0 }}
                animate={{ opacity: 0.9, rotate: 6 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                whileHover={{ rotate: 12, scale: 1.1 }}
                src={asset("mmyv0w7x-a0xozyk.png")}
                alt=""
                className="pointer-events-none absolute -bottom-7 -right-1 h-24 w-24 sm:-right-6 sm:h-28 sm:w-28"
              />
            </motion.div>
          </div>
        </section>

        <SectionShell
          id="about"
          kicker="About"
          title="Mission and Vision"
          subtitle="A community built for inclusive learning, collaboration, and innovation."
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card className="relative overflow-hidden p-8 h-full">
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#ee8d0b]/10 blur-3xl" />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ee8d0b]/15 text-[#ee8d0b] ring-1 ring-inset ring-[#ee8d0b]/25">
                      <Sparkles className="h-6 w-6" />
                    </div>
                    <div className="text-sm font-bold uppercase tracking-widest text-[#ee8d0b]">
                      Mission
                    </div>
                  </div>
                  <p className="text-base leading-8 text-white/80">
                    Our mission is to build an inclusive and passionate community
                    of students who will become the next generation of cloud
                    computing leaders. We cultivate continuous learning through
                    workshops, hackathons, and knowledge sharing. We empower
                    students to become changemakers who shape the future with the
                    transformative power of the cloud.
                  </p>
                </div>
              </Card>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card className="relative overflow-hidden p-8 h-full">
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/5 blur-3xl" />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white ring-1 ring-inset ring-white/10">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div className="text-sm font-bold uppercase tracking-widest text-white/70">
                      Vision
                    </div>
                  </div>
                  <p className="text-base leading-8 text-white/80">
                    We envision a dynamic student organization where passionate
                    learners from diverse backgrounds collaborate to harness AWS,
                    ignite innovation, and become empowered changemakers shaping
                    the future of technology.
                  </p>
                </div>
              </Card>
            </motion.div>
          </div>
        </SectionShell>

        {/* Team Carousel Section - Full Screen */}
        <section id="team" className="relative">
          <div className="absolute top-0 left-0 right-0 z-10 pt-14 pb-8 bg-gradient-to-b from-[#191919] to-transparent pointer-events-none">
            <div className="mx-auto w-full max-w-6xl px-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="max-w-3xl"
              >
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                  className="text-xs font-semibold uppercase tracking-widest text-[#ee8d0b]"
                >
                  Leadership
                </motion.div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="mt-3 text-3xl font-extrabold tracking-tight text-white md:text-4xl"
                >
                  Meet Our Team
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="mt-3 text-sm leading-6 text-white/65 md:text-base"
                >
                  Passionate leaders driving innovation and building community.
                </motion.p>
              </motion.div>
            </div>
          </div>
          
          <TeamCarousel
            members={[
              {
                name: "Kenneth C. Hular",
                role: "Chief Executive Officer / Captain",
                image: "/src/assets/pictures/kenneth.svg",
                bio: "Leads the club's strategic vision and oversees all operations, fostering a culture of innovation and excellence in cloud computing education",
                color: "from-[#ee8d0b]/20 to-transparent",
                facebook: "#",
                linkedin: "#",
                email: "kenneth@example.com",
              },
              {
                name: "Paula Paredes",
                role: "Executive Secretary",
                image: "",
                bio: "Manages administrative operations, coordinates meetings, and ensures seamless communication across all club activities and initiatives",
                color: "from-purple-500/20 to-transparent",
                facebook: "#",
                linkedin: "#",
                email: "dearah@example.com",
              },
              {
                name: "Alyra Zarina C. Santarin",
                role: "Co-Captain & Chief Finance Officer",
                image: "/src/assets/pictures/alyra.svg",
                bio: "Oversees financial planning, budget management, and co-leads strategic initiatives to ensure sustainable growth and fiscal responsibility",
                color: "from-blue-500/20 to-transparent",
                facebook: "#",
                linkedin: "#",
                email: "michelle@example.com",
              },
              {
                name: "Humprey Dwight Lewis A. Ocay",
                role: "Vice-Chief Finance Officer",
                image: "/src/assets/pictures/humprey.svg",
                bio: "Supports financial operations, manages expense tracking, and assists in developing funding strategies for club programs and events",
                color: "from-green-500/20 to-transparent",
                facebook: "#",
                linkedin: "#",
                email: "member4@example.com",
              },
              {
                name: "Marco C. Dalanon",
                role: "Chief Operations Officer",
                image: "/src/assets/pictures/marco.svg",
                bio: "Streamlines day-to-day operations, optimizes workflows, and ensures efficient execution of all club activities and member services",
                color: "from-pink-500/20 to-transparent",
                facebook: "#",
                linkedin: "#",
                email: "member5@example.com",
              },
              {
                name: "Jan Kendrick P. Zamudio",
                role: "Vice-Chief Operations Officer",
                image: "/src/assets/pictures/jan.svg",
                bio: "Assists in operational management, coordinates logistics for events, and supports the implementation of organizational processes",
                color: "from-yellow-500/20 to-transparent",
                facebook: "#",
                linkedin: "#",
                email: "member6@example.com",
              },
              {
                name: "Gwyneth Mae R. Hagos",
                role: "Chief Marketing Officer",
                image: "/src/assets/pictures/gwyneth.svg",
                bio: "Develops marketing strategies, manages brand presence, and drives member engagement through creative campaigns and outreach initiatives",
                color: "from-red-500/20 to-transparent",
                facebook: "#",
                linkedin: "#",
                email: "member7@example.com",
              },
              {
                name: "Elreen Aya A. De Guzman",
                role: "Vice-Chief Marketing Officer",
                image: "/src/assets/pictures/elreen.svg",
                bio: "Supports marketing initiatives, creates promotional content, and manages social media channels to expand club visibility and reach",
                color: "from-indigo-500/20 to-transparent",
                facebook: "#",
                linkedin: "#",
                email: "member8@example.com",
              },
              {
                name: "Kyle Daniel Evardome",
                role: "Chief Relations Officer",
                image: "/src/assets/pictures/kyle.svg",
                bio: "Builds strategic partnerships, manages external relations, and fosters connections with industry professionals and academic institutions",
                color: "from-teal-500/20 to-transparent",
                facebook: "#",
                linkedin: "#",
                email: "member9@example.com",
              },
              {
                name: "",
                role: "Vice-Chief Relations Officer",
                image: "",
                bio: "Supports partnership development, coordinates networking events, and maintains relationships with stakeholders and sponsors",
                color: "from-cyan-500/20 to-transparent",
                facebook: "#",
                linkedin: "#",
                email: "member10@example.com",
              },
              {
                name: "Christian Paulo Argete",
                role: "Chief Creatives Officer",
                image: "",
                bio: "Leads creative direction, designs visual assets, and ensures brand consistency across all club materials and communications",
                color: "from-orange-500/20 to-transparent",
                facebook: "#",
                linkedin: "#",
                email: "member11@example.com",
              },
              {
                name: "Joanna Jonson",
                role: "Vice-Chief Creatives Officer",
                image: "",
                bio: "Assists in creative projects, produces multimedia content, and supports the design team in delivering engaging visual experiences",
                color: "from-lime-500/20 to-transparent",
                facebook: "#",
                linkedin: "#",
                email: "member12@example.com",
              },
              {
                name: "Marc Daniel D. Enguero",
                role: "Chief Technology Officer",
                image: "",
                bio: "Ensuring smooth day-to-day operations and efficient resource management for the club",
                color: "from-lime-500/20 to-transparent",
                facebook: "#",
                linkedin: "#",
                email: "member12@example.com",
              },
            ]}
          />
        </section>

        <SectionShell
          id="origin"
          kicker="Story"
          title="How AWS Cloud Club-Spade started"
          subtitle="AWSLC-Spade was founded to extend the community of AWS Cloud Club Philippines and grow cloud computing within CvSU."
        >
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <Card className="p-7">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 overflow-hidden rounded-2xl bg-white/10 ring-1 ring-inset ring-white/10">
                  <img
                    src={asset("mmyv0w7c-yzfqn1d.png")}
                    alt="CvSU"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div>
                  <div className="text-base font-extrabold">
                    Cavite State University
                  </div>
                  <p className="mt-2 text-sm leading-7 text-white/70">
                    CvSU Main Campus, located in Indang, Cavite, is known for
                    fostering innovation and leadership across diverse fields.
                    CvSU is committed to producing globally competitive graduates
                    who uphold truth, excellence, and service.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="overflow-hidden">
              <div className="relative aspect-[16/10] w-full">
                <img
                  src={asset("mmyv0w7x-cy8ibon.png")}
                  alt="CvSU Main Campus"
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              </div>
            </Card>
          </div>
        </SectionShell>

        <SectionShell
          id="programs"
          kicker="Programs"
          title="Skill Builder Departments"
          subtitle="Hands-on learning to enhance your expertise and success."
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              {
                title: "Software and Web Development",
                desc: "Begin with core programming principles and advance into modern app design, coding techniques, and deployment strategies.",
                image: "mmyv0w7y-5nu8171.png",
                gradient: "from-blue-500/20 via-cyan-500/20 to-transparent",
                iconBg: "bg-blue-500/15",
                iconRing: "ring-blue-500/25",
              },
              {
                title: "Data Analytics",
                desc: "Collect, interpret, and analyze complex datasets to identify trends, predict outcomes, and support strategic planning.",
                image: "mmyv0w7y-08ul6uu.png",
                gradient: "from-purple-500/20 via-pink-500/20 to-transparent",
                iconBg: "bg-purple-500/15",
                iconRing: "ring-purple-500/25",
              },
              {
                title: "AI / ML",
                desc: "Develop intelligent systems, learn neural networks, and implement AI algorithms to address real-world challenges.",
                image: "mmyv0w7y-e4kptgo.png",
                gradient: "from-green-500/20 via-emerald-500/20 to-transparent",
                iconBg: "bg-green-500/15",
                iconRing: "ring-green-500/25",
              },
              {
                title: "Solutions Architect",
                desc: "Design scalable, efficient, and secure system architectures that meet business requirements.",
                image: "mmyv0w7y-x9b8lb8.png",
                gradient: "from-[#ee8d0b]/20 via-orange-500/20 to-transparent",
                iconBg: "bg-[#ee8d0b]/15",
                iconRing: "ring-[#ee8d0b]/25",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card className="relative overflow-hidden p-8 h-full group">
                    <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                    <div className="relative">
                      <div className="flex items-start justify-between gap-6 mb-6">
                        <div className="flex-1">
                          <h3 className="text-xl font-extrabold text-white group-hover:text-[#ee8d0b] transition-colors">
                            {item.title}
                          </h3>
                          <p className="mt-3 text-sm leading-7 text-white/70">
                            {item.desc}
                          </p>
                        </div>
                        <motion.div
                          whileHover={{ rotate: 360, scale: 1.1 }}
                          transition={{ duration: 0.6 }}
                          className={`relative flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl ${item.iconBg} ring-1 ring-inset ${item.iconRing}`}
                        >
                          <div className="absolute -left-4 -top-3 h-16 w-16 rounded-full bg-[#ee8d0b]/20 blur-[28px]" />
                          <img
                            src={asset(item.image)}
                            alt=""
                            className="relative h-14 w-14 object-contain"
                            loading="lazy"
                          />
                        </motion.div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="secondary" size="sm" className="group-hover:bg-[#ee8d0b] group-hover:text-black transition-colors">
                          Learn more <ArrowRight className="h-4 w-4" />
                        </Button>
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: "auto" }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 + 0.3, duration: 0.4 }}
                          className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent"
                        />
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </SectionShell>

        <SectionShell
          id="events"
          kicker="Events"
          title="Hackathons"
          subtitle="Build under pressure, collaborate fast, and showcase your work."
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="overflow-hidden h-full">
                <div className="relative">
                  <div className="absolute top-4 left-4 z-10">
                    <Badge className="backdrop-blur-sm bg-black/40">
                      <Calendar className="h-3.5 w-3.5" />
                      Recent Events
                    </Badge>
                  </div>
                  <div className="flex gap-4 overflow-x-auto p-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {[
                      "mmyv0w7y-3knjpi9.png",
                      "mmyv0w7y-ana7p36.png",
                      "mmyv0w7y-9azxyzd.png",
                    ].map((imgName, i) => (
                      <motion.div
                        key={imgName}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.5 }}
                        whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 2 : -2 }}
                        className="relative h-64 w-80 shrink-0 overflow-hidden rounded-2xl bg-white/5 ring-1 ring-inset ring-white/10"
                      >
                        <img
                          src={asset(imgName)}
                          alt="Hackathon"
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8 h-full flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ee8d0b]/15 text-[#ee8d0b] ring-1 ring-inset ring-[#ee8d0b]/25">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <div className="text-sm font-bold uppercase tracking-widest text-[#ee8d0b]">
                    Hackathon Projects
                  </div>
                </div>
                <p className="text-sm leading-7 text-white/70 mb-6">
                  Explore sample outputs, posters, and snapshots from previous
                  activities and project showcases.
                </p>
                <div className="grid grid-cols-2 gap-4 flex-1">
                  {["mmyv0w7y-9azxyzd.png", "mmyv0w7y-s9rk9hj.png"].map((imgName, i) => (
                    <motion.div
                      key={imgName}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + 0.2, duration: 0.5 }}
                      whileHover={{ scale: 1.05, y: -4 }}
                      className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white/5 ring-1 ring-inset ring-white/10"
                    >
                      <img
                        src={asset(imgName)}
                        alt="Project"
                        className="absolute inset-0 h-full w-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>
        </SectionShell>

        <SectionShell
          id="resources"
          kicker="Resources"
          title="What’s Next and A Glimpse of Our Journey"
          subtitle="Upcoming highlights and moments from the community."
        >
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.05fr_0.95fr]">
            <Card className="p-7">
              <div className="text-xl font-extrabold">
                <span className="text-white/90">What’s </span>
                <span className="text-[#ee8d0b]">Next</span>
                <span className="text-white/90">?</span>
              </div>
              <div className="mt-5 rounded-2xl bg-black/25 p-5 ring-1 ring-inset ring-white/10">
                <div className="text-base font-extrabold">Campus Devcon 2025</div>
                <p className="mt-2 text-sm leading-7 text-white/70">
                  A tech summit bringing students and professionals together to
                  explore innovations in IoT, AI, Mobile Development, and Data
                  Analytics with talks and panels led by industry leaders.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <Badge className="bg-white/5 text-white ring-white/10">
                    IoT
                  </Badge>
                  <Badge className="bg-white/5 text-white ring-white/10">
                    AI
                  </Badge>
                  <Badge className="bg-white/5 text-white ring-white/10">
                    Mobile
                  </Badge>
                  <Badge className="bg-white/5 text-white ring-white/10">
                    Data
                  </Badge>
                </div>
              </div>
            </Card>

            <Card className="p-7">
              <div className="flex items-center justify-between gap-3">
                <div className="text-xl font-extrabold">
                  <span className="text-white/90">A </span>
                  <span className="text-[#ee8d0b]">Glimpse</span>
                  <span className="text-white/90"> of Our Journey</span>
                </div>
                <Badge>2024</Badge>
              </div>
              <p className="mt-2 text-sm leading-7 text-white/70">
                Highlights and snapshots from activities. Images are samples,
                credits to the owner.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {["mmyv0w7x-cfnynzd.png", "mmyv0w7x-dmqibfk.png"].map((imgName) => (
                  <div
                    key={imgName}
                    className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white/5 ring-1 ring-inset ring-white/10"
                  >
                    <img
                      src={asset(imgName)}
                      alt="Journey"
                      className="absolute inset-0 h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl bg-black/25 p-5 ring-1 ring-inset ring-white/10">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold text-white/70">
                      March 2025
                    </div>
                    <div className="mt-1 text-base font-extrabold">
                      What to Expect?
                    </div>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-inset ring-white/10">
                    <Calendar className="h-5 w-5 text-white" />
                  </div>
                </div>
                <div className="mt-4 grid gap-2">
                  {[
                    { date: "21st | Makati", title: "Power-up assembly" },
                    { date: "25th", title: "Club activity" },
                    { date: "30th", title: "Community meetup" },
                  ].map((e) => (
                    <div
                      key={e.date}
                      className="flex items-center justify-between gap-3 rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-inset ring-white/10"
                    >
                      <div className="text-xs font-semibold text-white/70">
                        {e.date}
                      </div>
                      <div className="text-sm font-extrabold">{e.title}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-5">
                  <Button variant="secondary" size="sm">
                    View Calendar <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </SectionShell>

        <SectionShell
          id="get-involved"
          kicker="Get Involved"
          title="Be part of the AWS Cloud Club - Spade community!"
          subtitle="Support the club, join as a member, or volunteer as an ACE."
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="relative overflow-hidden p-8 h-full">
                  <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-[#ee8d0b]/20 blur-3xl" />
                  <div className="relative flex flex-col sm:flex-row items-center gap-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ee8d0b]/15 text-[#ee8d0b] ring-1 ring-inset ring-[#ee8d0b]/25">
                          <Sparkles className="h-6 w-6" />
                        </div>
                        <h3 className="text-2xl font-extrabold text-white">Help us Grow!</h3>
                      </div>
                      <p className="text-base leading-7 text-white/70 mb-6">
                        Your support helps us organize events, provide resources, and build a stronger community.
                      </p>
                      <Button variant="primary">
                        Click to Donate <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                    <motion.div
                      whileHover={{ rotate: 5, scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="flex items-center justify-center"
                    >
                      <div className="h-48 w-48 overflow-hidden rounded-3xl bg-white p-4 ring-4 ring-white/10">
                        <img
                          src={asset("mmyv0w7c-mflrzai.svg")}
                          alt="Donation QR"
                          className="h-full w-full object-contain"
                          loading="lazy"
                        />
                      </div>
                    </motion.div>
                  </div>
                </Card>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <Card className="p-8 h-full">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 h-full">
                  {[
                    {
                      title: "Be a Member",
                      desc: "Gain access to learning resources, events, and a network of like-minded individuals.",
                      image: "mmyv0w7c-hxdqvc0.png",
                      cta: "Sign up to be a Member",
                      gradient: "from-blue-500/20 to-transparent",
                    },
                    {
                      title: "Be an ACE",
                      desc: "Join a committee and help with key tasks, projects, and events while sharpening your skills.",
                      image: "mmyv0w7c-5wtmgu9.png",
                      cta: "Sign up to be an ACE",
                      gradient: "from-[#ee8d0b]/20 to-transparent",
                    },
                  ].map((x, i) => (
                    <motion.div
                      key={x.title}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + 0.3, duration: 0.5 }}
                      whileHover={{ y: -6 }}
                      className="relative rounded-3xl bg-black/25 p-6 ring-1 ring-inset ring-white/10 group overflow-hidden"
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br ${x.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                      <div className="relative">
                        <h4 className="text-lg font-extrabold text-white group-hover:text-[#ee8d0b] transition-colors">
                          {x.title}
                        </h4>
                        <p className="mt-2 text-xs leading-6 text-white/70">
                          {x.desc}
                        </p>
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          className="mt-4 h-40 w-full overflow-hidden rounded-2xl bg-white p-3 ring-2 ring-white/10"
                        >
                          <img
                            src={asset(x.image)}
                            alt={`${x.title} QR`}
                            className="h-full w-full object-contain"
                            loading="lazy"
                          />
                        </motion.div>
                        <div className="mt-4">
                          <Button variant="secondary" size="sm" className="w-full">
                            {x.cta}
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>
        </SectionShell>

        <SectionShell
          id="contact"
          kicker="Contact"
          title="We’d love to hear from you!"
          subtitle="Send a message and we’ll get back to you."
        >
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Card className="p-7">
              <form
                className="grid gap-4"
                onSubmit={(e) => {
                  e.preventDefault();
                }}
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <div className="mb-1.5 text-xs font-semibold text-white/70">
                      First Name
                    </div>
                    <Input placeholder="First name" />
                  </div>
                  <div>
                    <div className="mb-1.5 text-xs font-semibold text-white/70">
                      Last Name
                    </div>
                    <Input placeholder="Last name" />
                  </div>
                </div>
                <div>
                  <div className="mb-1.5 text-xs font-semibold text-white/70">
                    Email Address
                  </div>
                  <Input placeholder="Email address" type="email" />
                </div>
                <div>
                  <div className="mb-1.5 text-xs font-semibold text-white/70">
                    Message
                  </div>
                  <Textarea placeholder="Enter your message, comments, or queries..." />
                </div>
                <div className="pt-1">
                  <Button className="w-full">Submit</Button>
                </div>
              </form>
            </Card>

            <Card className="p-7">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#ee8d0b]/15 text-[#ee8d0b] ring-1 ring-inset ring-[#ee8d0b]/25">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-base font-extrabold">Find us at</div>
                  <p className="mt-2 text-sm leading-7 text-white/70">
                    Cavite State University - Main Campus, Indang, Cavite
                  </p>
                  <a
                    className="mt-4 inline-flex"
                    href="https://www.google.com/maps/search/?api=1&query=Cavite%20State%20University%20Main%20Campus%20Indang%20Cavite"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Button variant="secondary" size="sm">
                      See in Google Maps <ExternalLink className="h-4 w-4" />
                    </Button>
                  </a>
                </div>
              </div>

              <div className="mt-6 overflow-hidden rounded-3xl bg-white/5 ring-1 ring-inset ring-white/10">
                <div className="relative aspect-[16/10] w-full">
                  <img
                    src={asset("mmyv0w7x-yhu9xse.png")}
                    alt="Map"
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                </div>
              </div>
            </Card>
          </div>
        </SectionShell>

        <SectionShell
          id="faqs"
          kicker="FAQs"
          title="Frequently Asked Questions"
          subtitle="Quick answers to common questions about the club."
        >
          <div className="grid grid-cols-1 gap-3">
            {[
              "How do I join the club?",
              "Are there membership fees?",
              "Can beginners join workshops?",
              "How do I volunteer as an ACE?",
            ].map((q) => (
              <details
                key={q}
                className="group rounded-3xl bg-white/5 px-6 py-5 ring-1 ring-inset ring-white/10"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                  <div className="text-sm font-extrabold">{q}</div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-inset ring-white/10 transition group-open:bg-[#ee8d0b]/15 group-open:text-[#ee8d0b] group-open:ring-[#ee8d0b]/25">
                    <ArrowRight className="h-4 w-4 rotate-90 transition group-open:rotate-[270deg]" />
                  </div>
                </summary>
                <p className="mt-3 text-sm leading-7 text-white/70">
                  Share more details here. Replace this text with your official
                  answer when ready.
                </p>
              </details>
            ))}
          </div>
        </SectionShell>
      </main>

      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative border-t border-white/5 bg-black/20 overflow-hidden"
      >
        <div className="absolute -left-40 -bottom-40 h-80 w-80 rounded-full bg-[#ee8d0b]/10 blur-[120px]" />
        <div className="absolute -right-40 -top-40 h-80 w-80 rounded-full bg-white/5 blur-[120px]" />
        
        <div className="relative mx-auto w-full max-w-6xl px-4 py-16">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="flex items-center gap-3 mb-5"
              >
                <img
                  src={asset("mmyv0w7y-vz476up.png")}
                  alt="AWS Cloud Club - Spade"
                  className="h-12 w-12 rounded-2xl object-cover ring-2 ring-white/10"
                  loading="lazy"
                />
                <div className="leading-tight">
                  <div className="text-base font-extrabold tracking-tight">
                    AWS Cloud
                  </div>
                  <div className="text-sm font-semibold text-[#ee8d0b]">
                    Club - Spade
                  </div>
                </div>
              </motion.div>
              <p className="text-sm leading-7 text-white/65">
                Building the next generation of cloud computing leaders through 
                hands-on learning, collaboration, and innovation.
              </p>
              <div className="mt-6 flex items-center gap-2">
                <div className="h-px flex-1 bg-gradient-to-r from-[#ee8d0b]/50 to-transparent" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <h4 className="text-sm font-extrabold text-white mb-5 flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-[#ee8d0b]" />
                Explore
              </h4>
              <div className="grid gap-3">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.05, duration: 0.4 }}
                  >
                    <NavLink href={item.href} className="w-fit hover:text-[#ee8d0b] transition-colors">
                      {item.label}
                    </NavLink>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + navItems.length * 0.05, duration: 0.4 }}
                >
                  <NavLink href="#faqs" className="w-fit hover:text-[#ee8d0b] transition-colors">
                    FAQs
                  </NavLink>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <h4 className="text-sm font-extrabold text-white mb-5 flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-[#ee8d0b]" />
                Connect
              </h4>
              <div className="flex items-center gap-3">
                <motion.a
                  href="#"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, type: "spring", stiffness: 300 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-inset ring-white/10 transition hover:bg-[#ee8d0b]/15 hover:ring-[#ee8d0b]/25 text-white/60 hover:text-[#ee8d0b]"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </motion.a>
                <motion.a
                  href="#"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, type: "spring", stiffness: 300 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-inset ring-white/10 transition hover:bg-[#ee8d0b]/15 hover:ring-[#ee8d0b]/25 text-white/60 hover:text-[#ee8d0b]"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </motion.a>
                <motion.a
                  href="mailto:contact@awslearningclub.com"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6, type: "spring", stiffness: 300 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-inset ring-white/10 transition hover:bg-[#ee8d0b]/15 hover:ring-[#ee8d0b]/25 text-white/60 hover:text-[#ee8d0b]"
                  aria-label="Email"
                >
                  <Mail className="h-5 w-5" />
                </motion.a>
              </div>
              <div className="mt-6">
                <p className="text-xs text-white/50 mb-2">Stay updated</p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="flex-1 h-10 rounded-xl bg-white/5 px-4 text-sm text-white placeholder:text-white/40 ring-1 ring-inset ring-white/10 focus:outline-none focus:ring-2 focus:ring-[#ee8d0b]/60"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="h-10 px-4 rounded-xl bg-[#ee8d0b] text-black text-sm font-semibold hover:bg-[#ff9a1f] transition-colors"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-12 border-t border-white/5 pt-8"
          >
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs font-semibold text-white/50">
                © {new Date().getFullYear()} AWS Cloud Club - Spade. All rights reserved.
              </div>
              <div className="flex items-center gap-6 text-xs font-semibold text-white/50">
                <a href="#" className="hover:text-[#ee8d0b] transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-[#ee8d0b] transition-colors">Terms of Service</a>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.footer>
    </motion.div>
    </>
  );
}

