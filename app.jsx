const { useState, useEffect } = React;
const { HashRouter, Routes, Route, NavLink, useLocation } = ReactRouterDOM;

function Header() {
  const location = useLocation();
  useEffect(() => {
    // scroll to top on route change
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return (
    <header className="header">
      <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'20px 0'}}>
        <div className="brand">MY<span style={{color:'#00E8F8'}}>PORT</span>FOLIO</div>
        <nav className="nav">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/skills">Skills</NavLink>
          <NavLink to="/portfolio">Portfolio</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </div>
    </header>
  );
}

function Home() {
  return (
    <section className="container">
      <div className="main">
        <div className="detail">
          <h1><span>Hi, It's Me</span> <br/> I'm <span style={{color:'#00E8F8'}}>NAGESH BABU</span></h1>
          <p>WELCOME TO MY PORTFOLIO...</p>
          <div className="social">
            <a href="https://www.instagram.com/worlds_greatest_.lover/#"><i className="bi bi-instagram"/></a>
            <a href="https://www.linkedin.com/in/nagesh-babu-budda-737495237"><i className="bi bi-linkedin"/></a>
            <a href="https://www.facebook.com/nagesh.babu.3762584?mibextid=ZbWKwL"><i className="bi bi-facebook"/></a>
          </div>
        </div>
        <div className="images">
          <img src="./image/profile.jpg" alt="profile" />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="container">
      <div className="box">
        <h1><span>Hi, It's Me</span> <br/> I'm <span style={{color:'#00E8F8'}}>NAGESH BABU</span></h1>
        <div className="don">
          <p>I'm from <span style={{color:'#00E8F8'}}> MADANAPALLI</span> Annamayya district.</p>
          <p>I'm an Engineering Graduate from <span style={{color:'#00E8F8'}}>MOTHER THERESA INSTITUTE OF ENGINEERING AND TECHNOLOGY, PALAMANER.</span></p>
          <p>I completed my bachelors in the stream of <span style={{color:'#00E8F8'}}>ELECTRONICS AND COMMUNICATION ENGINEERING.</span></p>

          <h1 style={{fontStyle:'italic', textAlign:'center'}}>EDUCATION</h1>
          <br/>
          <div style={{overflowX:'auto'}}>
            <table border="2" height="300px" align="center" cellPadding="5">
              <thead>
                <tr style={{color:'#00E8F8'}}>
                  <th>QUALIFICATION</th>
                  <th>DEGREE</th>
                  <th>COLLEGE</th>
                  <th>PASSOUT</th>
                  <th>PERCENTAGE</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>DEGREE</th>
                  <th>B.TECH-ECE</th>
                  <th>MOTHER THERESA INSTITUTE OF ENGINEERING AND TECHNOLOGY</th>
                  <th>2023</th>
                  <th>73.23%</th>
                </tr>
                <tr>
                  <th>INTER</th>
                  <th>MPC</th>
                  <th>SRI SIDDARTHA JR COLLEGE</th>
                  <th>2019</th>
                  <th>90.07%</th>
                </tr>
                <tr>
                  <th>HIGHER EDUCATION</th>
                  <th>SSC</th>
                  <th>NARAYANA HIGH SCHOOL</th>
                  <th>2017</th>
                  <th>95%</th>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const skills = [
    { name: 'HTML', value: 90, className: 'html' },
    { name: 'CSS', value: 80, className: 'css' },
    { name: 'JAVA SCRIPT', value: 75, className: 'js' },
    { name: 'JAVA', value: 70, className: 'java' }
  ];
  return (
    <section className="container">
      <div className="skill">
        <div className="sk"><h1 align="center">SKILLS</h1></div>
        <div className="con" align="center">
          {skills.map((s) => (
            <div className="s" key={s.name}>
              <h1>{s.name}</h1>
              <span className="bar"><span className={s.className}>{s.value}%</span></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const items = [
    { href: 'https://nageshfreezweb-933.netlify.app/', src: './image/frelogo.png', h: 100, w: 200 },
    { href: 'https://nageshrbweb-933.netlify.app/', src: './image/logorb.png', h: 100, w: 280 },
    { href: 'https://nageshyotubeweb-933.netlify.app/', src: './image/logou.jpeg', h: 100, w: 250 },
    { href: 'https://nageshnetflixweb-933.netlify.app/', src: './image/Netflix-Logo.png', h: 100, w: 200 },
    { href: 'https://nageshshaaadhiweb-933.netlify.app/', src: './image/LOGO.png', h: 100, w: 250 },
    { href: 'https://nageshsurpriseweb-933.netlify.app/', src: './image/surlogo.jpeg', h: 200, w: 180 },
    { href: 'https://nageshthemesweb-933.netlify.app/', src: './image/themes.jpeg', h: 200, w: 200 },
    { href: 'https://nageshspidyweb-933.netlify.app/', src: './image/spidy.jpeg' }
  ];
  return (
    <section>
      <div className="head" align="center"><span style={{color:'azure'}}>MY</span><span style={{color:'#00E8F8'}}>WORK</span></div>
      <div className="container grid cols-3">
        {items.map((it, idx) => (
          <a key={idx} href={it.href} target="_blank" rel="noreferrer" className="card" style={{textAlign:'center'}}>
            <img src={it.src} height={it.h} width={it.w} />
          </a>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="container">
      <div className="form1">
        <div className="us">CONTACT US <span style={{color:'#fff'}}>BY FILLING</span> THE BELOW FORM..</div>
        <form onSubmit={(e)=>{e.preventDefault(); alert('Thanks! I will reach out soon.')}}>
          <div>
            <input placeholder="Enter fullname" type="text" required />
            <div>
              <input placeholder="Enter email" type="email" required />
              <div>
                <input placeholder="Enter mobile number" type="tel" />
                <div>
                  <input placeholder="Enter location" type="text" />
                  <br/><br/>
                  <button className="cnt" type="submit">submit</button>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>

      <div className="contact">
        <h1 align="center"><span style={{color:'#00E8F8'}}>CONTACT</span><span style={{color:'#fff'}}> ME</span></h1>
        <div className="details" align="center">
          <div className="pro"><img src="./image/Remini20210820174625011.jpg" height="400" width="300"/></div>
          <div className="pro">
            <div className="pro1">
              <h1 align="center">PHONENUMBER:</h1>
              <p align="center">+91 9347389559</p>
              <h1 align="center">EMAIL:</h1>
              <p align="center"><a href="mailto:nageshbabu933@gmail.com">nageshbabu933@gmail.com</a></p>
              <h1 align="center">linkedin:</h1>
              <p align="center"><a href="https://www.linkedin.com/in/nagesh-babu-budda-737495237">https://www.linkedin.com/in/nagesh-babu-budda-737495237</a></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <HashRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </HashRouter>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);



