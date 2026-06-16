export default function Footer() {
  return (
    <footer className="footer-new">
      <div className="footer-new-main">
        <div className="footer-new-left">
          <div className="footer-new-brand">
            <div className="footer-logo-container">
              <img src="/nitj-logo.png" alt="NIT Jalandhar Logo" className="footer-logo-img" />
            </div>
            <div className="footer-brand-text">
              <h2 className="institute-name">Dr. B R Ambedkar National Institute</h2>
              <h2 className="institute-name">of Technology, Jalandhar</h2>
            </div>
          </div>
          
          <div className="footer-new-contact">
            <div className="contact-item">
              <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              <span>G.T Road, Amritsar Bypass, Jalandhar,<br/>Punjab, India 144024</span>
            </div>
            <div className="contact-item">
              <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              <span>ctp@nitj.ac.in</span>
            </div>
            <div className="contact-item">
              <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              <span>9988005931, 9015407795</span>
            </div>
          </div>

          <div className="footer-new-social">
            <a href="#" className="social-link"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg></a>
            <a href="#" className="social-link"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg></a>
            <a href="#" className="social-link"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg></a>
            <a href="#" className="social-link"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a>
            <a href="#" className="social-link"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.16 1 12 1 12s0 3.84.46 5.58a2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.84 23 12 23 12s0-3.84-.46-5.58z"></path><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"></polygon></svg></a>
          </div>
        </div>

        <div className="footer-new-right">
          <h3 className="footer-new-title">Quick Links</h3>
          <div className="footer-new-links-grid">
            <div className="footer-new-col">
              <a href="#">Placement Stats</a>
              <a href="#">UnderGrad Courses</a>
              <a href="#">PostGrad Courses</a>
              <a href="#">Departments</a>
              <a href="#">Academic Calender</a>
              <a href="#">Clubs And Societies</a>
              <a href="#">Campus Life</a>
            </div>
            <div className="footer-new-col">
              <a href="#">Brochures</a>
              <a href="#">Placement Cell</a>
              <a href="#">Recruitment</a>
              <a href="#">Research</a>
              <a href="#">Patent</a>
            </div>
            <div className="footer-new-col">
              <a href="#">Institute Prospectus(2024 2025)</a>
              <a href="#">Annual Reports</a>
              <a href="#">UGC Act</a>
              <a href="#">NIT Act and statutes</a>
              <a href="#">Pension</a>
              <a href="#">Ministry of Education</a>
              <a href="#">Notifications</a>
              <a href="#">Annual Property Return Rules/Policies</a>
            </div>
            <div className="footer-new-col">
              <a href="#">NIRF 2024</a>
              <a href="#">NewsLetter</a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-new-bottom">
        <div className="footer-new-bottom-inner">
          <p>© Copyright 2022, All Rights Reserved NIT Jalandhar</p>
          <p>Developed By <span className="highlight-team">Placement Portal Dev Team</span></p>
        </div>
      </div>
    </footer>
  );
}
