import { SKILLS } from '@/projects'

export const Skills = () => (
  <section className="skills">
    <h2 className="section-title">Ce que je sais faire, et où je l’ai fait</h2>
    <div className="skills-groups">
      {SKILLS.map(({ title, items }) => (
        <div key={title}>
          <h3 className="skills-group">{title}</h3>
          <dl>
            {items.map(([name, projects]) => (
              <div
                className="skill"
                key={name}
              >
                <dt>{name}</dt>
                <dd>{projects}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  </section>
)
