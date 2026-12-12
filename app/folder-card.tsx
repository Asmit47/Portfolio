import Image from "next/image";
import { ArrowUpRight, FileText } from "lucide-react";

type Props = {
  id: string;
  title: string;
  subtitle: string;
  sheet?: string;
  action?: string;
  preview?: { src: string; width: number; height: number };
};

export default function FolderCard({ id, title, subtitle, sheet, action = "View project", preview }: Props) {
  return (
    <article className="folder-card">
      <a className="folder-link" href={`#${id}`}>
        <div className="folder-art">
          <div className="folder-back" aria-hidden="true" />
          <div className="folder-sheet sheet-one" aria-hidden="true" />
          <div className="folder-sheet sheet-preview" aria-hidden="true">
            {preview ? (
              <Image src={preview.src} alt="" width={preview.width} height={preview.height} sizes="(max-width: 760px) 90vw, 430px" />
            ) : (
              <div className="folder-sample"><FileText size={19} />{sheet ?? subtitle}</div>
            )}
          </div>
          <div className="folder-sheet sheet-top" aria-hidden="true"><FileText size={15} /> <span>{subtitle}</span></div>
          <div className="folder-face">
            <h4>{title}</h4>
            <span className="folder-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
          </div>
        </div>
        <div className="folder-caption">
          <span>{subtitle}</span>
          <strong>{action} <ArrowUpRight size={13} aria-hidden="true" /></strong>
        </div>
      </a>
    </article>
  );
}
