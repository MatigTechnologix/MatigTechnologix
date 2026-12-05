import Link from "next/link";
import { Footer } from "../../../../components/site";

type TeamMember = {
  id: string;
  name: string;
  role: string;
  image: string | null;
  linkedin: string | null;
  display_order: number;
};

const SURL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SKEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

async function getMember(id: string): Promise<TeamMember | null> {
  try {
    const response = await fetch(
      `${SURL}/rest/v1/TeamMember?id=eq.${encodeURIComponent(id)}&select=id,name,role,image,linkedin,display_order&limit=1`,
      {
        headers: {
          apikey: SKEY,
          Authorization: `Bearer ${SKEY}`,
        },
        next: { revalidate: 60 },
      }
    );

    if (!response.ok) {
      console.error("Member fetch failed:", await response.text());
      return null;
    }

    const members: TeamMember[] = await response.json();
    const member = members[0];

    if (!member) return null;

    return {
      ...member,
      image: member.image?.trim() || null,
      linkedin: member.linkedin?.trim() || null,
    };
  } catch (error) {
    console.error("Member fetch error:", error);
    return null;
  }
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="25"
      height="25"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.09 18.45H5.13V9h2.96v9.45ZM6.61 7.71a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.04 10.74h-2.96v-4.6c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.68H9.41V9h2.84v1.29h.04c.4-.74 1.36-1.52 2.8-1.52 2.99 0 3.56 1.97 3.56 4.53v5.15Z" />
    </svg>
  );
}

export default async function TeamMemberProfile({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const member = await getMember(id);

  if (!member) {
    return (
      <>
        <main className="profile-page">
          <div className="profile-unavailable">
            <h1>Profile Unavailable</h1>
            <p>This team member profile could not be found.</p>
            <Link href="/team">← Back to Our Team</Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <main className="profile-page">
        <section className="profile-container">
          <Link href="/team" className="back-link">
            <span>←</span> Back to Our Team
          </Link>

          <article className="profile-card">
            <div className="profile-image-wrap">
              {member.image ? (
                <img
                  src={member.image}
                  alt={member.name}
                  className="profile-image"
                />
              ) : (
                <div className="profile-placeholder">
                  {member.name.charAt(0)}
                </div>
              )}
            </div>

            <div className="profile-content">
              <h1>{member.name}</h1>
              <p className="profile-role">{member.role}</p>

              <div className="profile-divider" />

              {member.linkedin ? (
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-linkedin"
                >
                  <LinkedInIcon />
                  <span>Connect on LinkedIn</span>
                  <span className="profile-arrow">→</span>
                </a>
              ) : (
                <span className="profile-no-linkedin">
                  LinkedIn profile unavailable
                </span>
              )}
            </div>
          </article>
        </section>
      </main>

      <Footer />

      <style>{`
        .profile-page {
          min-height: 75vh;
          background: #FFFFFF;
          color: #17243A;
        }

        .profile-container {
          width: min(100% - 40px, 900px);
          margin: 0 auto;
          padding: 48px 0 85px;
        }

        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #3478F6;
          text-decoration: none;
          font-size: 16px;
          font-weight: 650;
          margin-bottom: 25px;
          transition: color .2s ease;
        }

        .back-link:hover {
          color: #1656BD;
        }

        .back-link span {
          font-size: 24px;
        }

        .profile-card {
          width: 100%;
          max-width: 780px;
          margin: 0 auto;
          overflow: hidden;
          background: #FFFFFF;
          border: 1px solid #E5EAF2;
          border-radius: 32px;
          box-shadow: 0 16px 42px rgba(52, 120, 246, .11);
        }

        .profile-image-wrap {
          width: 100%;
          aspect-ratio: 1.08 / 1;
          overflow: hidden;
          background: #EDF3FA;
        }

        .profile-image {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 30%;
        }

        .profile-placeholder {
          height: 100%;
          display: grid;
          place-items: center;
          color: #3478F6;
          font-size: 130px;
          font-weight: 800;
        }

        .profile-content {
          text-align: center;
          padding: 32px 24px 28px;
        }

        .profile-content h1 {
          color: #17243A;
          font-size: clamp(30px, 5vw, 48px);
          font-weight: 850;
          line-height: 1.2;
          letter-spacing: -1.3px;
          margin: 0 0 7px;
          overflow-wrap: anywhere;
        }

        .profile-role {
          color: #68778C;
          font-size: clamp(20px, 3vw, 27px);
          line-height: 1.4;
          margin: 0;
        }

        .profile-divider {
          width: min(100%, 470px);
          height: 1px;
          background: #E5EAF2;
          margin: 23px auto 21px;
        }

        .profile-linkedin {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
          color: #1677CE;
          font-size: 20px;
          font-weight: 550;
          text-decoration: none;
          transition: color .2s ease;
        }

        .profile-linkedin:hover {
          color: #0D56AD;
        }

        .profile-arrow {
          font-size: 29px;
          transition: transform .2s ease;
        }

        .profile-linkedin:hover .profile-arrow {
          transform: translateX(5px);
        }

        .profile-no-linkedin {
          color: #8995A7;
          font-size: 16px;
        }

        .profile-unavailable {
          width: min(100% - 40px, 600px);
          margin: 0 auto;
          padding: 100px 0;
          text-align: center;
        }

        .profile-unavailable h1 {
          font-size: 32px;
          color: #17243A;
        }

        .profile-unavailable p {
          color: #68778C;
          margin-bottom: 25px;
        }

        .profile-unavailable a {
          color: #3478F6;
          text-decoration: none;
          font-weight: 700;
        }

        @media (max-width: 560px) {
          .profile-container {
            width: min(100% - 30px, 390px);
            padding: 30px 0 55px;
          }

          .profile-card {
            border-radius: 22px;
          }

          .profile-image-wrap {
            aspect-ratio: 1 / 1;
          }

          .profile-content {
            padding: 25px 15px;
          }

          .profile-linkedin {
            font-size: 16px;
            gap: 9px;
          }
        }
      `}</style>
    </>
  );
}
```