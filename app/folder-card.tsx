import Image from "next/image";
import { ArrowUpRight, Braces, FileText } from "lucide-react";

type Props = {
  id: string;
  title: string;
  subtitle: string;
  preview?: { src: string; width: number; height: number };
};

export default function FolderCard({ id, title, subtitle, preview }: Props) {
  return (
    <article className="folder-card">
      <a className="folder-link" href={`#${id}`}>
        <div className="folder-art">
          <div className="folder-back" aria-hidden="true" />
          <div className="folder-sheet sheet-one" aria-hidden="true" />
          <div className="folder-sheet sheet-preview" aria-hidden="true">
            {preview ? (
              <Image src={preview.src} alt="" width={preview.width} height={preview.height} sizes="(max-width: 760px) 90vw, 360px" />
            ) : (
              <div className="folder-sample"><Braces size={22} /> Synthetic indicators<br />risk · handle · phone · link</div>
            )}
          </div>
          <div className="folder-sheet sheet-top" aria-hidden="true"><FileText size={15} /> <span>{subtitle}</span></div>
          <div className="folder-face">
            <h3>{title}</h3>
            <span className="folder-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
          </div>
        </div>
        <div className="folder-caption">
          <span>{subtitle}</span>
          <strong>View project <ArrowUpRight size={13} aria-hidden="true" /></strong>
        </div>
      </a>
    </article>
  );
}
