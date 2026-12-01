const skills = ['C++', 'C#', 'HTML', 'CSS', 'JavaScript', 'React', 'Photoshop', 'Figma', 'Canva'];

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="section-container about-layout">
        <div className="about-heading">
          <span className="section-label">ABOUT ME</span>
          <h2>A little about my journey.</h2>
          <p>Learning, building, creating, and growing through every experience.</p>
          <div className="about-decoration"><span>01</span><div /><span>MY STORY</span></div>
        </div>

        <div className="about-content">
          <p>
            I'm a <strong>Software Engineering student</strong> at the Faculty of Computers and Artificial
            Intelligence, Assiut National University, with a strong foundation in programming,
            problem-solving, and software development.
          </p>
          <p>
            Throughout my academic journey, I have built a solid understanding of programming
            fundamentals using <strong>C++</strong>, studied Object-Oriented Programming (OOP) with
            <strong> C#</strong>, and developed several console-based projects, including a
            <strong> Supermarket Management System</strong>. I also studied Data Structures using C++
            and applied my knowledge by developing a <strong>CPU Scheduling project</strong>.
          </p>
          <p>
            I'm passionate about <strong>Front-end Development</strong>, with a particular interest in
            <strong> React</strong>. Currently, I'm studying Front-end Development through the
            <strong> Digital Egypt Pioneers Initiative (DEPI)</strong>, where I'm strengthening my skills
            in HTML, CSS, JavaScript, and React. The program gives me the opportunity to apply what I
            learn through practical tasks and projects, improve my problem-solving and development
            skills, and gain a better understanding of how to build modern, responsive, and
            user-friendly web applications following industry best practices.
          </p>
          <p>
            In addition to programming, I have a strong passion for <strong>Graphic Design</strong>.
            I'm a Graphic Designer at <strong>Human for Good Student Activity</strong> and serve as the
            <strong> Vice Media Team Lead at Helpers Assiut Community</strong>, where I create visual
            content, contribute to branding, and support community initiatives.
          </p>
          <p>
            I'm always eager to learn, embrace new challenges, and collaborate on meaningful projects.
            I'm currently seeking <strong>internship and freelance opportunities as a Front-end Developer</strong>,
            where I can apply my academic and practical experience, continue developing my skills,
            and build impactful digital experiences.
          </p>

          <div className="about-skills">
            <span className="skills-title">MY CURRENT TOOLKIT</span>
            <div className="skill-tags">
              {skills.map((skill) => <span key={skill}>{skill}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
