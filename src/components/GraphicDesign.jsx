const skills = [
  ['01', 'Photo Manipulation', 'Combining images and elements to create realistic and creative visual compositions.'],
  ['02', 'Image Retouching', 'Enhancing photographs, correcting imperfections, and refining image details.'],
  ['03', 'Background Editing', 'Removing, replacing, and creating backgrounds that fit the visual concept.'],
  ['04', 'Photo Compositing', 'Blending multiple visual elements into one cohesive and realistic artwork.'],
  ['05', 'Lighting & Shadows', 'Adjusting light, shadows, and color tones to create depth and realism.'],
  ['06', 'Texture Editing', 'Working with textures, surfaces, and fine details to enhance the final result.'],
];

const projects = [
  { number: '01', category: 'PHOTO MANIPULATION', title: 'Creative Photo Manipulation', description: 'A visual composition created by combining multiple images and elements into one artwork.', tools: ['Adobe Photoshop', 'Compositing', 'Lighting'] },
  { number: '02', category: 'IMAGE RETOUCHING', title: 'Photo Retouching', description: 'Image enhancement through detailed corrections, retouching, and visual refinement.', tools: ['Adobe Photoshop', 'Retouching'] },
  { number: '03', category: 'BACKGROUND EDITING', title: 'Background Transformation', description: 'Transforming the original background into a new visual environment.', tools: ['Adobe Photoshop', 'Masking', 'Color Grading'] },
  { number: '04', category: 'PHOTO COMPOSITING', title: 'Visual Compositing', description: 'Combining separate visual elements into a unified and balanced composition.', tools: ['Adobe Photoshop', 'Blending', 'Shadows'] },
  { number: '05', category: 'LIGHTING & SHADOWS', title: 'Lighting & Color Enhancement', description: 'Creating visual depth through lighting adjustments, shadows, and color treatment.', tools: ['Adobe Photoshop', 'Lighting', 'Color Grading'] },
  { number: '06', category: 'TEXTURE EDITING', title: 'Texture & Detail Editing', description: 'Enhancing visual surfaces and details to achieve a more polished final artwork.', tools: ['Adobe Photoshop', 'Texture Editing'] },
];

export default function GraphicDesign() {
  return (
    <section id="graphic-design" className="gd-section">
      <div className="section-container">
        <div className="gd-heading">
          <span className="section-label">GRAPHIC DESIGN / PHOTOSHOP</span>
          <h2>Beyond the <span>Original.</span></h2>
          <p>Transforming ordinary images into compelling visual stories through photo manipulation, retouching, compositing, and creative image editing.</p>
        </div>

        <div className="gd-skills-heading">
          <h3>What I Do</h3><span>CREATIVE SKILLS</span>
        </div>
        <div className="gd-skills-grid">
          {skills.map(([number, title, description]) => (
            <article className="gd-skill-card" key={number}>
              <span className="gd-skill-number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>

        <div className="gd-projects-heading">
          <div>
            <span className="section-label">SELECTED CREATIVE WORK</span>
            <h2>From Concept to <span>Creation.</span></h2>
          </div>
          <p>Every project tells a story. Explore the original images alongside the final edited results to see the transformation.</p>
        </div>

        <div className="gd-projects-grid">
          {projects.map((project) => (
            <article className="gd-project-card" key={project.number}>
              <div className="gd-comparison">
                <div className="gd-image-box">
                  <img src={`/images/graphic-design/project-${project.number}-before.jpg`} alt={`${project.title} - Original image`} loading="lazy" />
                  <span className="gd-image-label">BEFORE</span>
                </div>
                <div className="gd-image-box">
                  <img src={`/images/graphic-design/project-${project.number}-after.jpg`} alt={`${project.title} - Final edited result`} loading="lazy" />
                  <span className="gd-image-label gd-after-label">AFTER</span>
                </div>
              </div>
              <div className="gd-project-info">
                <span className="gd-project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="gd-tools">{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
                <div className="gd-project-footer"><span>PROJECT {project.number}</span><span>BEFORE / AFTER</span></div>
              </div>
            </article>
          ))}
        </div>

        <div className="gd-closing">
          <span>THE PROCESS MATTERS</span>
          <h3>It's not just editing.<br /><span>It's transforming the visual.</span></h3>
        </div>
      </div>
    </section>
  );
}
