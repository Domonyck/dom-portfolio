import { ArrowUpRight, Award } from "lucide-react";
import {
  sections,
  projects,
  skills,
  github,
  contacts,
  profile,
  certificates,
  certificateEmpty,
} from "./sections";

export default function TopicContent({
  id,
}: {
  id: (typeof sections)[number]["id"];
}) {
  return (
    <>
      {id === "about" && (
        <div className="bio">
          <h3>
            {profile.name} · {profile.role}
          </h3>
          <p>{profile.intro}</p>
          <a href={github}>
            GitHub <ArrowUpRight size={18} />
          </a>
        </div>
      )}
      {id === "certificates" &&
        (certificates.length ? (
          certificates.map(({ name, issuer, href }) => (
            <a className="credential" key={href} href={href}>
              {name} · {issuer}
              <ArrowUpRight size={18} />
            </a>
          ))
        ) : (
          <p className="credential">
            <Award aria-hidden="true" />
            {certificateEmpty}
          </p>
        ))}
      {id === "projects" && (
        <div className="grid md:grid-cols-2 gap-10 md:gap-7">
          {projects.map((project) => (
            <article key={project.repo}>
              <a href={github + "/" + project.repo}>
                <div className="preview">
                  <img
                    loading="lazy"
                    src={project.image}
                    alt=""
                    width="600"
                    height="300"
                  />
                </div>
                <h3>
                  {project.name}
                  <ArrowUpRight />
                </h3>
              </a>
              <ul>
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <p>
                {project.text} {project.note}
              </p>
            </article>
          ))}
        </div>
      )}
      {id === "skills" &&
        skills.map(({ group, tools }) => (
          <div key={group} className="skill">
            <h3>{group}</h3>
            <ul>
              {tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
        ))}
      {id === "contact" && (
        <div className="actions">
          {contacts.map(({ href, label }) => (
            <a key={href} className="pill" href={href}>
              {label}
              <ArrowUpRight size={20} />
            </a>
          ))}
        </div>
      )}
    </>
  );
}
