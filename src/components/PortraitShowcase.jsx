const roles = [
  { text: 'Front-End Developer', className: 'role-top-left' },
  { text: 'Software Engineer', className: 'role-top-right' },
  { text: 'Graphic Designer', className: 'role-bottom-left' },
  { text: 'Vice Media Team Lead', className: 'role-bottom-right' },
];

// function CurvedArrow({ className, top = false }) {
//   return (
//     <svg className={`showcase-arrow ${className}`} viewBox="0 0 120 120" fill="none" aria-hidden="true">
//       {top ? (
//         <>
//           <path d="M12 12 C 72 12, 104 48, 94 100" stroke="#4a9db5" strokeWidth="2.5" strokeLinecap="round" />
//           <path d="M82 88 L94 102 L106 89" stroke="#f5f7f8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
//         </>
//       ) : (
//         <>
//           <path d="M108 12 C 48 12, 16 48, 26 100" stroke="#4a9db5" strokeWidth="2.5" strokeLinecap="round" />
//           <path d="M14 88 L26 102 L38 89" stroke="#f5f7f8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
//         </>
//       )}
//     </svg>
//   );
// }

export default function PortraitShowcase() {
  return (
    <section id="showcase" className="showcase-section section-container">
      <div className="showcase-heading">
        <span className="section-label">CREATIVE &amp; TECHNICAL ROLES</span>
        <h2>One Mind. Multiple Perspectives.</h2>
      </div>

      <div className="showcase-stage">
        <div className="portrait-glow" />
        <div className="portrait-orbit orbit-one" />
        <div className="portrait-orbit orbit-two" />

        {roles.map((role, index) => (
          <div key={role.text} className={`role-card ${role.className}`} style={{ animationDelay: `${index * 0.35}s` }}>
            <span className="role-dot" />{role.text}
          </div>
        ))}

        {/* <CurvedArrow className="arrow-top" top />
        <CurvedArrow className="arrow-bottom" /> */}

        <div className="blended-portrait-wrap">
          <img
            src="/images/abdelrahman-cutout.png"
            alt="Abdelrahman Khaled"
            className="blended-portrait-img"
          />
          <div className="portrait-placeholder" aria-hidden="true">
            AK
          </div>
        </div>
      </div>
    </section>
  );
}