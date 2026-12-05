
import Link from "next/link";
import { Footer } from "../../../components/site";

type TeamMember = {
  id: string;
  name: string;
  role: string;
  image: string | null;
  linkedin: string | null;
  email: string | null;
  display_order: number;
};

const SURL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SKEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

async function getTeamMembers(): Promise<TeamMember[]> {
  try {
    const response = await fetch(
      `${SURL}/rest/v1/TeamMember?select=id,name,role,image,linkedin,email,display_order&order=display_order.asc`,
      {
        headers: {
          apikey: SKEY,
          Authorization: `Bearer ${SKEY}`,
        },
        next: { revalidate: 60 },
      }
    );

    if (!response.ok) {
      console.error("Team fetch failed:", await response.text());
      return [];
    }

    const data: TeamMember[] = await response.json();

    return data.map((member) => ({
      ...member,
      image: member.image?.trim() || null,
      linkedin: member.linkedin?.trim() || null,
      email: member.email?.trim() || null,
    }));
  } catch (error) {
    console.error("Team fetch error:", error);
    return [];
  }
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="27"
      height="27"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.09 18.45H5.13V9h2.96v9.45ZM6.61 7.71a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.04 10.74h-2.96v-4.6c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.68H9.41V9h2.84v1.29h.04c.4-.74 1.36-1.52 2.8-1.52 2.99 0 3.56 1.97 3.56 4.53v5.15Z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="19"
      height="19"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export default async function TeamPage() {
  const members = await getTeamMembers();

  return (
    <>
      <main className="team-page">
        <section className="team-section">
          <div className="team-heading">
            <div className="team-eyebrow">
              <span />
              OUR TEAM
              <span />
            </div>

            <h1>
              Meet the People Behind <span>MATIG</span>
            </h1>

            <p>
              A team of passionate professionals working together to deliver
              exceptional results.
            </p>

            <div className="heading-underline" />
          </div>

          {members.length > 0 ? (
            <div className="team-grid">
              {members.map((member) => (
                <article className="team-card" key={member.id}>
                  <Link
                    href={`/team/${encodeURIComponent(member.id)}`}
                    className="member-profile-link"
                    aria-label={`View ${member.name}'s profile`}
                  >
                    <div className="member-image-wrap">
                      {member.image ? (
                        <img
                          src={member.image}
                          alt={member.name}
                          className="member-image"
                          loading={member.display_order > 2 ? "lazy" : "eager"}
                        />
                      ) : (
                        <div className="member-image-placeholder">
                          {member.name.charAt(0)}
                        </div>
                      )}
                    </div>

                    <div className="member-info">
                      <h2>{member.name}</h2>
                      <p>{member.role}</p>
                    </div>
                  </Link>

                  <div className="member-divider" />

                  <div className="member-social">
                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        className="member-email"
                        aria-label={`Email ${member.name}`}
                      >
                        <EmailIcon />
                        <span>{member.email}</span>
                      </a>
                    )}

                    {member.linkedin ? (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Connect with ${member.name} on LinkedIn`}
                      >
                        <LinkedInIcon />
                        <span>Connect on LinkedIn</span>
                        <span className="linkedin-arrow">→</span>
                      </a>
                    ) : (
                      <span className="linkedin-unavailable">
                        LinkedIn profile unavailable
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="team-empty">
              <h2>Our team profiles are currently unavailable.</h2>
              <p>Please try again later.</p>
            </div>
          )}
        </section>
      </main>

      <Footer />

      <style>{`
        .team-page {
          background: #FFFFFF;
          color: #17243A;
          min-height: 70vh;
        }

        .team-section {
          width: min(100% - 48px, 1390px);
          margin: 0 auto;
          padding: 76px 0 100px;
        }

        .team-heading {
          text-align: center;
          margin: 0 auto 54px;
        }

        .team-eyebrow {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 20px;
          color: #3478F6;
          font-size: 18px;
          font-weight: 800;
          letter-spacing: .7px;
          margin-bottom: 10px;
        }

        .team-eyebrow span {
          width: 90px;
          height: 2px;
          background: #3478F6;
        }

        .team-heading h1 {
          color: #17243A;
          font-size: clamp(32px, 5vw, 50px);
          font-weight: 850;
          line-height: 1.15;
          letter-spacing: -1.8px;
          margin: 0 0 12px;
        }

        .team-heading h1 span {
          color: #3478F6;
        }

        .team-heading > p {
          color: #68778C;
          font-size: clamp(15px, 2vw, 20px);
          line-height: 1.6;
          margin: 0 auto;
        }

        .heading-underline {
          width: 125px;
          height: 4px;
          background: #3478F6;
          border-radius: 10px;
          margin: 17px auto 0;
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 34px 28px;
          align-items: stretch;
        }

        .team-card {
          grid-column: span 2;
          width: 100%;
          max-width: 430px;
          justify-self: center;
          min-width: 0;
          overflow: hidden;
          background: #FFFFFF;
          border: 1px solid #DFE7F4;
          border-radius: 25px;
          box-shadow: 0 12px 30px rgba(52, 120, 246, .10);
          transition: transform .25s ease, box-shadow .25s ease;
        }

        .team-card:nth-child(1) {
          grid-column: 2 / span 2;
        }

        .team-card:nth-child(2) {
          grid-column: 4 / span 2;
        }

        .team-card:nth-child(3) {
          grid-column: 1 / span 2;
        }

        .team-card:nth-child(4) {
          grid-column: 3 / span 2;
        }

        .team-card:nth-child(5) {
          grid-column: 5 / span 2;
        }

        .team-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(52, 120, 246, .16);
        }

        .member-profile-link {
          display: block;
          color: inherit;
          text-decoration: none;
        }

        .member-image-wrap {
          width: 100%;
          aspect-ratio: 1.12 / 1;
          overflow: hidden;
          background: #EDF3FA;
        }

        .member-image {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: center 35%;
          transition: transform .45s ease;
        }

        .team-card:hover .member-image {
          transform: scale(1.035);
        }

        .member-image-placeholder {
          width: 100%;
          height: 100%;
          display: grid;
          place-items: center;
          color: #3478F6;
          font-size: 90px;
          font-weight: 800;
          background: #EDF3FA;
        }

        .member-info {
          text-align: center;
          padding: 17px 15px 9px;
        }

        .member-info h2 {
          color: #172B52;
          font-size: clamp(19px, 2vw, 25px);
          line-height: 1.3;
          font-weight: 800;
          margin: 0 0 3px;
          overflow-wrap: anywhere;
        }

        .member-info p {
          color: #68778C;
          font-size: 18px;
          line-height: 1.5;
          margin: 0;
        }

        .member-divider {
          width: 58%;
          height: 1px;
          background: #E5EAF2;
          margin: 0 auto;
        }

        .member-social {
          min-height: 62px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 12px 12px 15px;
        }

        .member-social a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          color: #1677CE;
          font-size: 16px;
          font-weight: 500;
          text-decoration: none;
          transition: color .2s ease;
        }

        .member-social a:hover {
          color: #0D56AD;
        }

        .member-social a svg {
          flex-shrink: 0;
        }

        .member-social .member-email {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          max-width: 100%;
          color: #3478F6;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          overflow-wrap: anywhere;
          word-break: break-word;
          text-align: center;
        }

        .member-social .member-email:hover {
          color: #0D56AD;
        }

        .member-email svg {
          flex-shrink: 0;
        }

        .linkedin-arrow {
          font-size: 25px;
          line-height: 1;
          transition: transform .2s ease;
        }

        .member-social a:hover .linkedin-arrow {
          transform: translateX(4px);
        }

        .linkedin-unavailable {
          color: #9AA5B5;
          font-size: 14px;
        }

        .team-empty {
          text-align: center;
          padding: 55px 20px;
          border: 1px solid #E5EAF2;
          border-radius: 16px;
        }

        .team-empty h2 {
          font-size: 22px;
          margin: 0 0 8px;
        }

        .team-empty p {
          color: #68778C;
          margin: 0;
        }

        @media (max-width: 900px) {
          .team-section {
            width: min(100% - 36px, 720px);
            padding: 55px 0 75px;
          }

          .team-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 24px 20px;
          }

          .team-card,
          .team-card:nth-child(n) {
            grid-column: auto;
            max-width: none;
          }

          .member-image-wrap {
            aspect-ratio: 1 / 1;
          }
        }

        @media (max-width: 560px) {
          .team-section {
            width: min(100% - 30px, 390px);
            padding: 42px 0 60px;
          }

          .team-heading {
            margin-bottom: 32px;
          }

          .team-eyebrow {
            font-size: 14px;
            gap: 12px;
          }

          .team-eyebrow span {
            width: 45px;
          }

          .team-heading h1 {
            letter-spacing: -1px;
          }

          .team-grid {
            grid-template-columns: 1fr;
            gap: 25px;
          }

          .team-card,
          .team-card:nth-child(n) {
            grid-column: auto;
            width: 100%;
          }

          .member-image-wrap {
            aspect-ratio: 1.12 / 1;
          }

          .member-info h2 {
            font-size: 23px;
          }

          .member-info p {
            font-size: 17px;
          }

          .member-social a {
            font-size: 15px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .team-card,
          .member-image,
          .linkedin-arrow {
            transition: none;
          }
        }
      `}</style>
    </>
  );
}
