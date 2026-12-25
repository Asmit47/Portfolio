import Image from "next/image";
import { ArrowUpRight, FileText } from "lucide-react";

type Props = {
  id: string;
  title: string;
  subtitle: string;
  preview?: string;
  action: string;
};

export default function FolderCard({ id, title, subtitle, preview, action }: Props) {
  return (
    <li className="folder-card reveal">
      <a className="folder-link" id={`folder-${id}`} href={`#${id}`} aria-controls={id}>
        <div className="folder-art">
          <div className="folder-back" aria-hidden="true" />
          <div className="folder-sheet sheet-one" aria-hidden="true"><FileText size={15} />Project overview</div>
          <div className="folder-sheet sheet-preview" aria-hidden="true">
            {preview
              ? <Image src={preview} alt="" width={720} height={340} unoptimized />
              : <span className={`sheet-label sheet-${id}`}>{subtitle}</span>}
          </div>
          <div className="folder-sheet sheet-top" aria-hidden="true"><FileText size={15} />{action}</div>
          <div className="folder-face">
            <h3>{title}</h3>
            <span className="folder-arrow"><ArrowUpRight size={19} aria-hidden="true" /></span>
          </div>
        </div>
        <div className="folder-caption">
          <span>{subtitle}</span>
          <strong>{action} <ArrowUpRight size={14} aria-hidden="true" /></strong>
        </div>
      </a>
    </li>
  );
}
