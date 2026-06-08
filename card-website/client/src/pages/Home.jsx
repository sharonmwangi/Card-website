import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import posterImage from '../assets/poster.jpg'
import { FaBookOpen, FaHeartPulse, FaScaleBalanced, FaShield, FaLeaf, FaWheelchair, FaGavel, FaHouse, FaUsers, FaTractor, FaPersonWalking, FaLocationDot, FaPhone, FaEnvelope, FaGlobe, FaFacebook, FaXTwitter, FaLinkedin, FaYoutube, FaArrowDown, FaCircleCheck, FaArrowRight } from 'react-icons/fa6'
import { MdVolunteerActivism, MdPolicy, MdElderly, MdOutlineGroups } from 'react-icons/md'
import { GiWheat } from 'react-icons/gi'
import { HiOutlineLightBulb, HiOutlineAcademicCap, HiOutlineChartBar, HiOutlineChatBubbleLeftRight, HiOutlineUserGroup, HiOutlineBriefcase } from 'react-icons/hi2'
import { TbTargetArrow } from 'react-icons/tb'
import { PiPlantFill } from 'react-icons/pi'

function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <VisionMission />
      <Stats />
      <About />
      <Pillars />
      <Impact />
      <Governance />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  )
}

function Hero() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${posterImage})`, backgroundSize: 'cover', backgroundPosition: 'center top' }} />
      <div style={{ position: 'absolute', inset: 0, background: '#1e6010', opacity: 0.75 }} />
      <div style={{ position: 'relative', zIndex: 10, maxWidth: '1100px', margin: '0 auto', padding: '0 2rem', color: 'white', width: '100%' }}>
        <span style={{ display: 'inline-block', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.3)', padding: '5px 18px', borderRadius: '20px', fontSize: '12px', letterSpacing: '0.08em', marginBottom: '24px' }}>
          Est. 2008 · Registered PBO 2023 · Nairobi, Kenya
        </span>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, lineHeight: 1.15, marginBottom: '20px', maxWidth: '700px' }}>
          Building Inclusive, <span style={{ color: '#f0c84a' }}>Resilient</span> Communities Across Kenya
        </h1>
        <p style={{ fontSize: '1.1rem', maxWidth: '560px', marginBottom: '36px', lineHeight: 1.8, opacity: 0.88 }}>
          Transforming communities through an innovative intergenerational model, where older persons are vital agents of sustainable social change.
        </p>
        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
          <a href="#about" style={{ background: '#c9a028', color: '#1e6010', padding: '13px 28px', borderRadius: '8px', textDecoration: 'none', fontWeight: 700, fontSize: '15px' }}>
            Explore Our Work
          </a>
          <a href="/apply" style={{ border: '2px solid rgba(255,255,255,0.6)', color: 'white', padding: '13px 28px', borderRadius: '8px', textDecoration: 'none', fontWeight: 500, fontSize: '15px' }}>
            Apply to Volunteer
          </a>
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)', color: 'white', opacity: 0.5, textAlign: 'center', fontSize: '13px' }}>
        <div>Scroll to explore</div>
        <FaArrowDown style={{ marginTop: '6px', fontSize: '18px' }} />
      </div>
    </div>
  )
}

function VisionMission() {
  return (
    <div style={{ padding: '80px 2rem', background: '#eaf8e5' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <p style={{ fontSize: '12px', fontWeight: 700, color: '#c9a028', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '10px' }}>— What Drives Us —</p>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#2d8019' }}>Our Vision, Mission & Values</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
          <div style={{ background: '#2d8019', borderRadius: '20px', padding: '36px' }}>
            <TbTargetArrow style={{ fontSize: '40px', color: '#f0c84a', marginBottom: '16px' }} />
            <h3 style={{ color: 'white', fontWeight: 700, fontSize: '1.2rem', marginBottom: '16px' }}>Our Vision</h3>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '14px', lineHeight: 1.85, margin: 0 }}>
              A society that appreciates, strengthens, and promotes the wellbeing of older persons, recognising them as productive contributors to development.
            </p>
          </div>
          <div style={{ background: '#43b02a', borderRadius: '20px', padding: '36px' }}>
            <PiPlantFill style={{ fontSize: '40px', color: 'white', marginBottom: '16px' }} />
            <h3 style={{ color: 'white', fontWeight: 700, fontSize: '1.2rem', marginBottom: '16px' }}>Our Mission</h3>
            <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '14px', lineHeight: 1.85, margin: 0 }}>
              Championing the welfare and rights of older persons by empowering them through sustainable development programs, research, and rural development.
            </p>
          </div>
          <div style={{ background: '#c9a028', borderRadius: '20px', padding: '36px' }}>
            <FaShield style={{ fontSize: '40px', color: '#2d8019', marginBottom: '16px' }} />
            <h3 style={{ color: '#2d8019', fontWeight: 700, fontSize: '1.2rem', marginBottom: '16px' }}>Core Values</h3>
            {['Stewardship', 'Integrity', 'Professionalism', 'Efficiency'].map((v) => (
              <div key={v} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <FaCircleCheck style={{ color: '#2d8019', fontSize: '14px', flexShrink: 0 }} />
                <span style={{ color: '#2d8019', fontWeight: 600, fontSize: '14px' }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function Stats() {
  const items = [
    { num: '20+', label: 'Households Built' },
    { num: '150+', label: 'Families Empowered' },
    { num: '150+', label: 'Farmers Supported' },
    { num: '60+', label: 'Active Volunteers' },
    { num: '2,000+', label: 'Older Persons Reached Daily' },
  ]
  return (
    <div style={{ background: '#2d8019', padding: '40px 2rem' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '20px', textAlign: 'center' }}>
        {items.map((s, i) => (
          <div key={i}>
            <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#f0c84a', marginBottom: '6px' }}>{s.num}</div>
            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.75)', lineHeight: 1.4 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function About() {
  return (
    <div id="about" style={{ padding: '80px 2rem', background: 'white' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
        <div style={{ position: 'relative' }}>
          <img src={posterImage} alt="CARD Kenya event" style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '16px' }} />
          <div style={{ position: 'absolute', bottom: '-16px', right: '-16px', background: '#c9a028', color: '#2d8019', padding: '14px 20px', borderRadius: '12px', boxShadow: '0 8px 24px rgba(0,0,0,0.15)' }}>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, lineHeight: 1 }}>2008</div>
            <div style={{ fontSize: '12px', fontWeight: 600 }}>Founded</div>
          </div>
        </div>
        <div>
          <p style={{ fontSize: '12px', fontWeight: 700, color: '#c9a028', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>— Who We Are</p>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#2d8019', marginBottom: '20px', lineHeight: 1.3 }}>CARD: From community roots to national impact</h2>
          <p style={{ color: '#555', lineHeight: 1.9, marginBottom: '16px', fontSize: '15px' }}>
            The Centre for Ageing and Rural Development (CARD) started as a community-based organization in 2008, nurtured within Egerton University. From the beginning, CARD held a simple but powerful conviction: older persons are not merely beneficiaries of development — they are vital agents of social transformation.
          </p>
          <p style={{ color: '#555', lineHeight: 1.9, marginBottom: '28px', fontSize: '15px' }}>
            In 2023, CARD transitioned into a nationally registered Public Benefits Organization (PBO), expanding its reach across Kenya to address poverty, exclusion, and inequality affecting Kenya's ageing population.
          </p>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#eaf8e5', border: '1px solid #5cc73c', padding: '10px 20px', borderRadius: '20px' }}>
            <FaCircleCheck style={{ color: '#43b02a' }} />
            <span style={{ color: '#2d8019', fontWeight: 600, fontSize: '14px' }}>Registered PBO — 2023</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function Pillars() {
  const navigate = useNavigate()
  const [pillars, setPillars] = useState([])

  const defaultPillars = [
    {
      _id: '1',
      number: '01',
      title: 'Women Empowerment',
      summary: 'Advancing the social, economic, and leadership potential of women and girls through capacity building and advocacy.',
      image: ''
    },
    {
      _id: '2',
      number: '02',
      title: 'Education & Intergenerational Learning',
      summary: "Literacy circles and forums connecting elders' knowledge with youth for sustainable community development.",
      image: ''
    },
    {
      _id: '3',
      number: '03',
      title: 'Health & Wellbeing',
      summary: 'HIV/AIDS awareness, preventive healthcare access, nutrition support, and safe water and sanitation advocacy.',
      image: ''
    },
    {
      _id: '4',
      number: '04',
      title: 'Climate Change & Environment',
      summary: 'Preserving indigenous ecological knowledge for climate adaptation and sustainable rural land use management.',
      image: ''
    },
  ]

  const iconMap = {
    '01': <FaUsers />,
    '02': <FaBookOpen />,
    '03': <FaHeartPulse />,
    '04': <FaLeaf />,
  }

  useEffect(() => {
    fetch('http://localhost:5000/api/pillars')
      .then(r => r.json())
      .then(data => { if (data.length > 0) setPillars(data); else setPillars(defaultPillars) })
      .catch(() => setPillars(defaultPillars))
  }, [])

  return (
    <div id="pillars" style={{ padding: '80px 2rem', background: '#f8fdf6' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <p style={{ fontSize: '12px', fontWeight: 700, color: '#c9a028', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '10px' }}>— What We Do —</p>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#2d8019', marginBottom: '12px' }}>Our Strategic Pillars</h2>
          <p style={{ color: '#777', fontSize: '15px', maxWidth: '520px', margin: '0 auto' }}>Click on any pillar to read the full details.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
          {pillars.map((p) => (
            <div key={p._id} onClick={() => navigate(`/pillar/${p._id}`)}
              style={{ border: '1px solid #e8f5e2', borderTop: '4px solid #43b02a', borderRadius: '12px', padding: '24px', background: 'white', cursor: 'pointer', transition: 'transform 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(67,176,42,0.15)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
            >
              <div style={{ width: '48px', height: '48px', background: '#eaf8e5', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', color: '#43b02a', marginBottom: '14px' }}>
                {iconMap[p.number] || <FaBookOpen />}
              </div>
              <div style={{ fontSize: '11px', fontWeight: 700, color: '#c9a028', marginBottom: '6px' }}>{p.number}</div>
              <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#2d8019', marginBottom: '8px' }}>{p.title}</h3>
              <p style={{ fontSize: '13px', color: '#777', lineHeight: 1.65, margin: '0 0 14px' }}>{p.summary}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#43b02a', fontSize: '13px', fontWeight: 600 }}>
                Read more <FaArrowRight style={{ fontSize: '11px' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Impact() {
  const items = [
    { icon: <FaHouse />, num: '20+', label: 'Households built/renovated' },
    { icon: <FaUsers />, num: '150+', label: 'Families empowered with capital' },
    { icon: <FaTractor />, num: '150+', label: 'Farmers supported with inputs' },
    { icon: <FaPersonWalking />, num: '60+', label: 'Active field volunteers' },
  ]
  return (
    <div style={{ padding: '80px 2rem', background: '#2d8019' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <p style={{ fontSize: '12px', fontWeight: 700, color: '#f0c84a', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '10px' }}>Our Impact</p>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'white', marginBottom: '12px' }}>Impact Metrics</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
          {items.map((m, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '20px', padding: '32px 20px', textAlign: 'center' }}>
              <div style={{ fontSize: '36px', color: '#f0c84a', marginBottom: '12px', display: 'flex', justifyContent: 'center' }}>{m.icon}</div>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#f0c84a', marginBottom: '8px' }}>{m.num}</div>
              <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.5 }}>{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Governance() {
  const units = [
    { icon: <HiOutlineUserGroup />, title: 'Board of Directors', desc: 'Strategic direction, legal compliance, and organizational oversight.' },
    { icon: <HiOutlineBriefcase />, title: 'Executive Director', desc: 'Overall leadership, partnership development, and resource mobilization.' },
    { icon: <HiOutlineChartBar />, title: 'Programmes & Strategy', desc: 'Programme planning, coordination, and performance reporting.' },
    { icon: <HiOutlineLightBulb />, title: 'Research, Policy & Learning', desc: 'Research design, policy analysis, and knowledge management.' },
    { icon: <HiOutlineAcademicCap />, title: 'Monitoring & Evaluation', desc: 'Data management, impact assessment, and quality assurance.' },
    { icon: <HiOutlineChatBubbleLeftRight />, title: 'Communications & Partnerships', desc: 'Strategic communications, digital engagement, and stakeholder relations.' },
  ]
  return (
    <div id="governance" style={{ padding: '80px 2rem', background: 'white' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <p style={{ fontSize: '12px', fontWeight: 700, color: '#c9a028', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '10px' }}>— Leadership —</p>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#2d8019', marginBottom: '12px' }}>Leadership & Governance</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          {units.map((u, i) => (
            <div key={i} style={{ background: '#f8fdf6', borderRadius: '12px', padding: '24px', border: '1px solid #e8f5e2' }}>
              <div style={{ width: '44px', height: '44px', background: '#c9a028', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', color: '#2d8019', marginBottom: '14px' }}>
                {u.icon}
              </div>
              <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#2d8019', marginBottom: '8px' }}>{u.title}</h3>
              <p style={{ fontSize: '13px', color: '#777', lineHeight: 1.65, margin: 0 }}>{u.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Gallery() {
  const [photos, setPhotos] = useState([])

  useEffect(() => {
    fetch('http://localhost:5000/api/gallery')
      .then(r => r.json())
      .then(data => setPhotos(data))
      .catch(() => setPhotos([]))
  }, [])

  return (
    <div id="gallery" style={{ padding: '80px 2rem', background: '#f8fdf6' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <p style={{ fontSize: '12px', fontWeight: 700, color: '#c9a028', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '10px' }}>— From The Field —</p>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#2d8019', marginBottom: '12px' }}>Gallery</h2>
          <p style={{ color: '#777', fontSize: '15px' }}>Real moments from our work across Kenya</p>
        </div>
        {photos.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px', color: '#999', background: '#eaf8e5', borderRadius: '12px', border: '2px dashed #5cc73c' }}>
            <MdElderly style={{ fontSize: '48px', marginBottom: '12px', opacity: 0.4 }} />
            <p style={{ fontWeight: 600 }}>Photos will appear here once uploaded from the admin panel</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }}>
            {photos.map((p, i) => (
              <div key={p._id} style={{ gridColumn: i === 0 ? 'span 2' : 'span 1', height: i === 0 ? '260px' : '180px', borderRadius: '12px', overflow: 'hidden', position: 'relative' }}>
                <img src={p.imageUrl} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(transparent, rgba(0,0,0,0.6))', padding: '12px', color: 'white', fontSize: '13px', fontWeight: 600 }}>
                  {p.title}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function Contact() {
  const info = [
    { icon: <FaLocationDot />, label: 'Address', value: 'Samburu Close, Suite 24, Off Magadi Road\nP.O. Box 62428-00200, Nairobi, Kenya' },
    { icon: <FaPhone />, label: 'Phone', value: '+254 20 255 6859\n+254 733 996 423' },
    { icon: <FaEnvelope />, label: 'Email', value: 'info@cardkenya.org' },
    { icon: <FaGlobe />, label: 'Website', value: 'www.cardkenya.org' },
  ]
  return (
    <div id="contact" style={{ padding: '80px 2rem', background: '#eaf8e5' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <p style={{ fontSize: '12px', fontWeight: 700, color: '#c9a028', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '10px' }}>— Reach Out —</p>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#2d8019', marginBottom: '12px' }}>Get in Touch</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {info.map((c, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', background: 'white', borderRadius: '12px', padding: '16px' }}>
                <div style={{ width: '40px', height: '40px', background: '#eaf8e5', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', color: '#43b02a', flexShrink: 0 }}>
                  {c.icon}
                </div>
                <div>
                  <p style={{ margin: '0 0 4px', fontSize: '11px', fontWeight: 700, color: '#c9a028', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{c.label}</p>
                  <p style={{ margin: 0, fontSize: '14px', color: '#2d8019', fontWeight: 600, whiteSpace: 'pre-line' }}>{c.value}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ background: 'white', borderRadius: '20px', padding: '32px' }}>
            <h3 style={{ color: '#2d8019', fontWeight: 700, fontSize: '1.1rem', marginBottom: '20px' }}>Send us a message</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <input type="text" placeholder="Full Name" style={{ padding: '12px 16px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none' }} />
              <input type="email" placeholder="Email Address" style={{ padding: '12px 16px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none' }} />
              <select style={{ padding: '12px 16px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', color: '#555' }}>
                <option value="">I am interested in...</option>
                <option>Volunteering</option>
                <option>Partnership / Funding</option>
                <option>Research Collaboration</option>
                <option>General Inquiry</option>
              </select>
              <textarea placeholder="Your message..." rows={4} style={{ padding: '12px 16px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', resize: 'vertical' }} />
              <button style={{ background: '#43b02a', color: 'white', border: 'none', padding: '13px', borderRadius: '8px', fontSize: '15px', fontWeight: 700, cursor: 'pointer' }}>
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Footer() {
  return (
    <footer style={{ background: '#1e6010', color: 'white', padding: '60px 2rem 28px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '40px', marginBottom: '40px' }}>
          <div>
            <p style={{ fontWeight: 800, fontSize: '1.4rem', margin: '0 0 4px' }}>CARD <span style={{ color: '#f0c84a' }}>Kenya</span></p>
            <p style={{ fontSize: '12px', opacity: 0.5, margin: '0 0 16px' }}>Celebrating Old Age, Transforming Communities</p>
            <p style={{ fontSize: '13px', opacity: 0.65, lineHeight: 1.8, maxWidth: '280px', margin: '0 0 20px' }}>
              A registered Public Benefits Organization championing the dignity and rights of older persons since 2008.
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              {[{ icon: <FaFacebook />, href: '#' }, { icon: <FaXTwitter />, href: '#' }, { icon: <FaLinkedin />, href: '#' }, { icon: <FaYoutube />, href: '#' }].map((s, i) => (
                <a key={i} href={s.href} style={{ width: '36px', height: '36px', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', textDecoration: 'none', fontSize: '15px' }}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p style={{ fontSize: '12px', fontWeight: 700, color: '#f0c84a', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>About CARD</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[['Home', '/'], ['About Us', '#about'], ['Pillars', '#pillars'], ['Governance', '#governance'], ['Gallery', '#gallery'], ['Contact', '#contact']].map(([l, h]) => (
                <a key={l} href={h} style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '13px' }}>{l}</a>
              ))}
            </div>
          </div>
          <div>
            <p style={{ fontSize: '12px', fontWeight: 700, color: '#f0c84a', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>Get Involved</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {['Volunteer', 'Partner With Us', 'Research Collaboration'].map((l) => (
                <a key={l} href="/apply" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '13px' }}>{l}</a>
              ))}
            </div>
          </div>
          <div>
            <p style={{ fontSize: '12px', fontWeight: 700, color: '#f0c84a', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>Contact</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}>
              <span>Samburu Close, Suite 24, Nairobi</span>
              <span>+254 733 996 423</span>
              <span>info@cardkenya.org</span>
              <span>www.cardkenya.org</span>
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <a href="http://localhost:5174" target="_blank" rel="noreferrer" style={{ color: 'rgba(255,255,255,0.2)', fontSize: '12px', textDecoration: 'none' }}>
            Staff Portal
          </a>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', fontSize: '12px', opacity: 0.4, flexWrap: 'wrap', gap: '8px' }}>
          <span>2025 Centre for Ageing and Rural Development. All rights reserved.</span>
          <span>Registered PBO · Nairobi, Kenya</span>
        </div>
      </div>
    </footer>
  )
}

export default Home