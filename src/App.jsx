import { useEffect, useMemo, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { Home01Icon, UserIcon, Folder01Icon, Archive01Icon, Mail01Icon } from '@hugeicons/core-free-icons';
import SplashCursor from './components/SplashCursor';
import GhostFibers from './components/GhostFibers';
import MaskedHeading from './components/MaskedHeading';
import CardSwap from './components/CardSwap';
import ReflectiveCard from './components/ReflectiveCard';
import CircularCarousel from './components/CircularCarousel';
import BranchedMenu from './components/BranchedMenu';
import AnimatedList from './components/AnimatedList';
import FolderFloat from './components/FolderFloat';
import RubberMenu from './components/RubberMenu';
import MicroSlats from './components/MicroSlats';
import Bento from './components/Bento';
import { site, texture, projects, repos, unwritten } from './data';
import mail from './assets/mail.jpg';
import code from './assets/code.jpg';
import clock from './assets/clock.jpg';

const PAGES = [['home', 'Home', Home01Icon], ['about', 'About', UserIcon], ['projects', 'Projects', Folder01Icon], ['archive', 'Archive', Archive01Icon], ['contact', 'Contact', Mail01Icon]];
const read = () => { const h = location.hash.slice(1); return PAGES.some(p => p[0] === h) ? h : 'home'; };
const open = url => window.open(url, '_blank', 'noopener');
const heading = { fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" };
const Link = ({ href, children, ghost }) => (
  <a className={ghost ? 'btn ghost' : 'btn'} href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
    {children}
  </a>
);

const Hero = ({ title, line }) => (
  <header className="band">
    <MicroSlats />
    <div className="band-copy"><h1 style={heading}>{title}</h1><p className="lede">{line}</p></div>
  </header>
);

function Home() {
  const picks = projects.filter(p => ['threat', 'cicd', 'f1'].includes(p.id)).map(p => ({ title: p.title, image: p.img }));
  return (
    <>
      <section className="hero">
        <div className="hero-bg"><GhostFibers glowColor="#4DB6D6" lineColor="#E6F8FF" secondaryColor="#1E7EA0" layers={3} twist={1.2} threads={72} fiberStyle="dots" depthOfField={0.85} hoverEffect="focus" intro mouseInteraction gradient="depth" speed={0.5} glow={0.8} vignette={0.45} grain={0.06} pulseOnClick /></div>
        <div className="hero-copy">
          <MaskedHeading tag="h1" text="Zoraiz Afridi" src={texture} fillScale={1.25} parallax={26} reveal="scale" trigger="view" align="left" weight={800} tracking={-0.01} lineHeight={0.95} textScale={0.15} style={heading} />
          <p className="lede">Somewhere between lights out and the first lock-up, there’s a number that saw it coming. I like finding that number.</p>
          <div className="row"><Link href="#projects">See the projects</Link><Link ghost href={site.github}>GitHub</Link></div>
        </div>
        <div className="hero-cards"><CardSwap items={picks} delay={4000} cardDistance={60} verticalDistance={70} depth={90} skewAmount={6} visibleCards={3} cardRadius={4} speed={1} bounce={0.35} parallax={0.5} hoverSpread={0.12} dim={0.5} autoplay pauseOnHover draggable /></div>
      </section>
    </>
  );
}

function About() {
  return (
    <>
    <Hero title="About me" line="The long version, minus the small talk." />
    <section className="page about">
      <div className="card"><ReflectiveCard webcam={false} name={site.name} role="Computer science student, Karachi" badge="" status="" idLabel="GitHub" idValue={site.handle} tint="#A9E4F7" grayscale={0} shine={0.6} glare={0.35} radius={16} width={320} height={440} enableTilt intro /></div>
      <div className="prose">
        <p>A Computer Science student with a strong interest in Machine Learning, Software Quality Assurance, and DevOps engineering. My fascination with Machine Learning started through Formula 1, where the use of telemetry, predictive analytics, and real-time data to make critical decisions sparked my curiosity about how data can be transformed into intelligence.</p>
        <p>I enjoy exploring how things work beneath the surface, whether that’s training a model, automating a workflow, testing software reliability, or investigating why something fails. I’m particularly interested in the intersection of intelligent systems and software engineering, and always looking for opportunities to learn, experiment, and build.</p>
      </div>
      <div className="skills">
        <h2>Skills</h2>
        <Bento items={[
          ['Machine learning', 'scikit-learn, neural networks, artificial intelligence'],
          ['Data', 'Python, NumPy, pandas, Matplotlib, Power BI'],
          ['Languages', 'Python, C++, Java, SQL, HTML5, CSS3'],
          ['DevOps', 'Docker, Kubernetes, CI, Git, GitHub, GitLab'],
          ['Cloud', 'AWS Lambda, ECS, EKS, S3, API Gateway, serverless'],
          ['Quality and tools', 'QA methods, MySQL, Microsoft Office']
        ].map(([title, text]) => ({ title, text, wide: true }))} />
      </div>
    </section>
    </>
  );
}

function Projects() {
  const [id, setId] = useState('threat');
  const p = projects.find(x => x.id === id);
  const menu = useMemo(() => [...new Set(projects.map(x => x.group))].map(g => ({ label: g, children: projects.filter(x => x.group === g).map(x => ({ value: x.id, label: x.title })) })), []);
  const items = projects.filter(x => x.id !== 'typing').map(x => ({ src: x.img, alt: x.title, title: x.title, subtitle: x.lang }));
  return (
    <>
    <Hero title="Projects" line="Pick one and look under the bonnet." />
    <section className="page">
      <div className="carousel"><CircularCarousel items={items} preset="cylinder" intro="rise" cardWidth={250} aspectRatio={1} speed={14} captions gap={25} tilt={-5} curve={1} perspective={2500} autoplay="drift" momentum={0.6} snap pauseOnHover focusOnClick draggable parallax={0.3} stretch={0.5} fadeColor="#0B2A3D" depthFade={0.55} innerShade={0.6} cornerRadius={4} /></div>
      <div className="split">
        <BranchedMenu items={menu} defaultOpen={[0, 1, 2, 3]} defaultActive="threat" onSelect={v => setId(v)} color="#E6F8FF" accentColor="#4DB6D6" lineColor="#1E7EA0" width={250} rowHeight={38} indent={36} trunk={14} radius={4} lineWidth={1.5} fontSize={15} drawDuration={400} foldDuration={300} />
        <article key={p.id} className="detail">
          <p className="meta">{p.lang}</p>
          <h2 style={heading}>{p.title}</h2>
          <p>{p.body}</p>
          <p className="meta">{p.tech}</p>
          <Link href={p.repo}>View the repo</Link>
        </article>
      </div>
    </section>
    </>
  );
}

function Archive() {
  return (
    <>
    <Hero title="The garage" line="Nine projects, newest first. Click one to open it on GitHub." />
    <section className="page archive">
      <div>
        <div className="folder"><FolderFloat items={unwritten} label="No write-up yet" sublabel="2 repos" trigger="hover" closeOnSelect physics={false} drift={0} onSelect={v => open(`${site.github}/${v}`)} folderColor="#104E6F" frontColor="#1E7EA0" paperColor="#E6F8FF" itemColor="#A9E4F7" itemTextColor="#0B2A3D" labelColor="#E6F8FF" width={200} height={148} radius={8} spread={80} lift={26} tilt={8} flapAngle={34} restAngle={16} openDuration={520} stagger={45} bounce={0.3} /></div>
      </div>
      <AnimatedList items={repos} onItemSelect={r => open(r.url)} animation="pop" theme="dark" width={560} maxHeight={560} radius={6} gap={8} stagger={0.05} fadeSize={56} frame showGradients displayScrollbar selectOnHover enableArrowNavigation />
    </section>
    </>
  );
}

function Contact() {
  const time = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit' });
  return (
    <>
    <Hero title="Box, box." line="On the radio it means come in. Here it means send me a message." />
    <section className="page">
      <Bento items={[
        { img: mail, title: 'Email', text: site.email, href: `mailto:${site.email}`, wide: true },
        { img: code, title: 'GitHub', text: site.handle, href: site.github },
        { img: clock, title: `${time} in Karachi`, text: 'My local time' }
      ]} />
    </section>
    </>
  );
}

export default function App() {
  const [route, setRoute] = useState(read);
  useEffect(() => { const f = () => { setRoute(read()); window.scrollTo(0, 0); }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  const Page = { home: Home, about: About, projects: Projects, archive: Archive, contact: Contact }[route];
  return (
    <>
      <SplashCursor colors={['#4DB6D6', '#A9E4F7', '#E6F8FF']} rainbow={false} size={1} force={1} swirl={3} trail={1} clickSplash colorSpeed={1} intensity={1} momentum={1} shading={1} glow={0} quality="high" intro contained={false} />
      <main key={route}><Page /></main>
      <nav className="dock" aria-label="Pages"><RubberMenu items={PAGES} value={route} /></nav>
    </>
  );
}
