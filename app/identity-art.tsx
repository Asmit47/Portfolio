import Image from "next/image";

type ApprovedPortrait = {
  src: string;
  width: number;
  height: number;
  objectPosition?: string;
};

// Keep this unset until Asmit supplies or approves a specific portrait.
const profile: { portrait: ApprovedPortrait | null } = { portrait: null };

export default function IdentityArt({ hero = false }: { hero?: boolean }) {
  const { portrait } = profile;
  const className = `identity-art ${hero ? "mast-portrait" : "intro-portrait"}`;

  if (portrait) {
    const { src, width, height, objectPosition } = portrait;
    return (
      <div className={className}>
        <Image
          src={src}
          alt={hero ? "Asmit Kaushal" : ""}
          width={width}
          height={height}
          style={{ objectPosition }}
          loading={hero ? "eager" : "lazy"}
          sizes={hero ? "(max-width: 759px) 57vw, 306px" : "(max-width: 759px) 89vw, 390px"}
        />
      </div>
    );
  }

  return (
    <div className={className} aria-hidden="true">
      <div className="identity-grid" />
      <div className="identity-top"><span>AK / 01</span><span>2026</span></div>
      <div className="identity-lettering"><span>A</span><span>K</span></div>
      <div className="identity-bottom"><span>ASMIT KAUSHAL</span><span>LUCKNOW, INDIA</span></div>
    </div>
  );
}
