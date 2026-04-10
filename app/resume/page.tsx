import { ResumeHeader } from "@/components/resume/resume-header";
import { ResumeSection } from "@/components/resume/resume-section";
import { resume } from "@/lib/data/resume";

export const metadata = {
  title: "Resume — Gasp Portfolio",
  description: "Full stack developer resume with experience and skills",
};

export default function ResumePage() {
  return (
    <div>
      <ResumeHeader data={resume} />

      {/* Skills */}
      <section className="section-light border-b-[3px] border-black">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <h2 className="font-heading font-black text-3xl mb-8 uppercase tracking-wide">
            Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {resume.skills.map((skill) => (
              <div key={skill.category}>
                <h3 className="font-heading font-bold text-lg mb-3 uppercase">
                  {skill.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="bg-bg border-2 border-black font-mono text-sm px-3 py-1"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <ResumeSection title="Experience" entries={resume.experience} />

      {/* Education */}
      <ResumeSection title="Education" entries={resume.education} />
    </div>
  );
}
