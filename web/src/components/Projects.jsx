import { Laptop, Phone } from '@/components/Devices'
import { ProjectInfo } from '@/components/ProjectInfo'
import { APPS, SITES } from '@/projects'

const List = ({ title, projects, Device }) => (
  <section>
    <h2 className="visually-hidden">{title}</h2>
    {projects.map((project) => (
      <div
        key={project.id}
        className="project"
        style={{ background: project.color }}
      >
        <Device>
          <img
            className="shot"
            src={project.screens[0]}
            alt=""
          />
        </Device>
        <ProjectInfo
          project={project}
          data-active=""
        />
      </div>
    ))}
  </section>
)

/** The projects without any motion, for visitors who asked for less of it */
export const Projects = () => (
  <>
    <List
      title="Sites web"
      projects={SITES}
      Device={Laptop}
    />
    <List
      title="Applications mobiles"
      projects={APPS}
      Device={Phone}
    />
  </>
)
