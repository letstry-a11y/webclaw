import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ProgressForm from "@/components/ai/ProgressForm";
import type { PortfolioRow } from "@/lib/ai-project-portfolio";
import { shanghaiDate } from "@/lib/report-week";

function UpdateText({ text }: { text: string }) {
  const preview = Array.from(text.trim().replace(/\s+/g, " "));
  if (preview.length <= 80 && text.split("\n").length <= 3) return <p>{text}</p>;
  return (
    <details className="project-full-note">
      <summary>
        <span className="note-preview">{preview.slice(0, 80).join("")}{preview.length > 80 && "…"}</span>
        <span className="note-expand">展开全文</span><span className="note-collapse">收起全文</span>
      </summary>
      <p>{text}</p>
    </details>
  );
}

export default function MobileProjectList({ items }: { items: PortfolioRow[] }) {
  return (
    <ul className="mobile-project-list" aria-label="项目状态与进展">
      {items.map((row) => {
        const note = row.progressNote;
        const at = note?.at ?? row.latestProgressAt;
        const task = row.stage.phase === "execution" || !row.requestId ? row.nextAction?.task : null;
        const nextStep = task || (row.requestId ? row.stage.next : null);
        return (
          <li key={row.id}>
            <article className="mobile-project-card">
              <div className="project-card-status">
                <span className="project-stage" data-phase={row.stage.phase}><span className="sr-only">当前阶段 </span>{row.stage.label}</span>
                {row.flags.includes("overdue") && <span className="project-overdue">已逾期 · 目标 {row.targetDate}</span>}
              </div>
              <h3><Link href={row.href}>{row.title}<ChevronRight size={18} aria-hidden="true"/></Link></h3>
              <dl className="project-card-meta">
                <div><dt>负责人</dt><dd>{row.owner ?? "待确认"}</dd></div>
                <div><dt>基础积分</dt><dd>{row.basePoints?.toLocaleString("zh-CN") ?? "待核定"}</dd></div>
                {row.stage.phase === "recruiting" && row.applicants !== null &&
                  <div><dt>已报名</dt><dd>{row.applicants} 人</dd></div>}
              </dl>
              <div className="project-card-update">
                <div className="project-update-heading">
                  <strong>{note ? "最近进展" : "流程动态"}</strong>
                  <time dateTime={at}>{shanghaiDate(at)}</time>
                </div>
                <UpdateText text={note?.text ?? row.latestProgress}/>
              </div>
              {note && row.latestProgressAt > note.at && row.latestProgress !== note.text &&
                <p className="project-next-step"><strong>流程动态</strong> {row.latestProgress} <time dateTime={row.latestProgressAt}>{shanghaiDate(row.latestProgressAt)}</time></p>}
              {nextStep && row.stage.phase !== "completed" && <p className="project-next-step"><strong>下一步</strong> {nextStep}</p>}
              <ProgressForm type={row.requestId ? "request" : "product"} id={row.requestId ?? row.productId!}
                label={note ? "记录新进展" : "填写首条进展"}/>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
