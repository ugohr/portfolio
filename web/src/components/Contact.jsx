import { EMAIL, GITHUB } from '@/projects'

export const Contact = () => (
  <footer
    className="contact"
    id="contact"
  >
    <h2 className="section-title">
      Un projet, un <span className="nowrap">poste ?</span> Écrivez-moi.
    </h2>
    <a
      className="contact-email"
      href={`mailto:${EMAIL}`}
    >
      {/* Lets the address wrap at a sensible place on small screens */}
      {EMAIL.split('@')[0]}
      <wbr />@{EMAIL.split('@')[1]}
    </a>
    <p>
      <a
        className="contact-link"
        href={GITHUB}
        target="_blank"
        rel="noreferrer"
      >
        Mon profil GitHub
      </a>
    </p>
  </footer>
)
