import React from 'react';

/**
 * Small, dependency-free Markdown renderer.
 * It builds React elements (never raw HTML), so note content can't inject markup.
 * Supports: headings (#..###), **bold**, *italic*, `code`, ```fences```, links,
 * bullet / numbered lists, > quotes, --- rules and - [ ] task lists.
 */

const SAFE_URL = /^(https?:\/\/|mailto:)/i;

function renderInline(text: string, prefix: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /(`[^`\n]+`)|(\*\*[^*\n]+\*\*)|(\*[^*\n]+\*)|(\[[^\]\n]+\]\([^)\s]+\))/g;
  let last = 0;
  let i = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    const key = `${prefix}-${i++}`;
    if (m[1]) {
      out.push(<code key={key} className="md-inline-code">{tok.slice(1, -1)}</code>);
    } else if (m[2]) {
      out.push(<strong key={key}>{renderInline(tok.slice(2, -2), key)}</strong>);
    } else if (m[3]) {
      out.push(<em key={key}>{renderInline(tok.slice(1, -1), key)}</em>);
    } else {
      const lm = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(tok);
      if (lm && SAFE_URL.test(lm[2])) {
        out.push(
          <a key={key} href={lm[2]} target="_blank" rel="noreferrer noopener">
            {lm[1]}
          </a>
        );
      } else {
        out.push(tok);
      }
    }
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const RE_FENCE = /^\s*```/;
const RE_HEADING = /^(#{1,3})\s+(.*)$/;
const RE_HR = /^\s*([-*_])(\s*\1){2,}\s*$/;
const RE_TASK = /^\s*[-*]\s+\[( |x|X)\]\s+(.*)$/;
const RE_UL = /^\s*[-*]\s+(.*)$/;
const RE_OL = /^\s*\d+[.)]\s+(.*)$/;
const RE_QUOTE = /^\s*>\s?(.*)$/;

const isSpecial = (l: string) =>
  RE_FENCE.test(l) || RE_HEADING.test(l) || RE_HR.test(l) || RE_TASK.test(l) ||
  RE_UL.test(l) || RE_OL.test(l) || RE_QUOTE.test(l);

export function Markdown({
  source,
  onToggleTask,
}: {
  source: string;
  /** Called with the zero-based line index of the task that was toggled. */
  onToggleTask?: (lineIndex: number) => void;
}) {
  const lines = source.replace(/\r\n?/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let k = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim() === '') { i++; continue; }

    if (RE_FENCE.test(line)) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !RE_FENCE.test(lines[i])) { code.push(lines[i]); i++; }
      i++; // closing fence
      blocks.push(<pre key={k++} dir="ltr" className="md-pre"><code>{code.join('\n')}</code></pre>);
      continue;
    }

    const h = RE_HEADING.exec(line);
    if (h) {
      const level = h[1].length;
      const content = renderInline(h[2], `h${k}`);
      const Tag = (`h${level}`) as 'h1' | 'h2' | 'h3';
      blocks.push(<Tag key={k++} dir="auto">{content}</Tag>);
      i++;
      continue;
    }

    if (RE_HR.test(line)) { blocks.push(<hr key={k++} />); i++; continue; }

    if (RE_TASK.test(line)) {
      const items: React.ReactNode[] = [];
      while (i < lines.length && RE_TASK.test(lines[i])) {
        const idx = i;
        const tm = RE_TASK.exec(lines[i])!;
        const done = tm[1].toLowerCase() === 'x';
        items.push(
          <li key={idx} dir="auto" className={done ? 'md-task md-done' : 'md-task'}>
            <input
              type="checkbox"
              checked={done}
              onChange={() => onToggleTask?.(idx)}
              disabled={!onToggleTask}
            />
            <span>{renderInline(tm[2], `t${idx}`)}</span>
          </li>
        );
        i++;
      }
      blocks.push(<ul key={k++} className="md-tasks">{items}</ul>);
      continue;
    }

    if (RE_UL.test(line)) {
      const items: React.ReactNode[] = [];
      while (i < lines.length && RE_UL.test(lines[i]) && !RE_TASK.test(lines[i])) {
        items.push(<li key={i} dir="auto">{renderInline(RE_UL.exec(lines[i])![1], `u${i}`)}</li>);
        i++;
      }
      blocks.push(<ul key={k++} dir="auto" className="md-ul">{items}</ul>);
      continue;
    }

    if (RE_OL.test(line)) {
      const items: React.ReactNode[] = [];
      while (i < lines.length && RE_OL.test(lines[i])) {
        items.push(<li key={i} dir="auto">{renderInline(RE_OL.exec(lines[i])![1], `o${i}`)}</li>);
        i++;
      }
      blocks.push(<ol key={k++} dir="auto" className="md-ol">{items}</ol>);
      continue;
    }

    if (RE_QUOTE.test(line)) {
      const parts: string[] = [];
      while (i < lines.length && RE_QUOTE.test(lines[i])) { parts.push(RE_QUOTE.exec(lines[i])![1]); i++; }
      blocks.push(<blockquote key={k++} dir="auto">{renderInline(parts.join(' '), `q${k}`)}</blockquote>);
      continue;
    }

    // paragraph
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() !== '' && !isSpecial(lines[i])) { para.push(lines[i]); i++; }
    if (para.length === 0) { para.push(line); i++; }
    const nodes: React.ReactNode[] = [];
    para.forEach((p, n) => {
      if (n > 0) nodes.push(<br key={`br${n}`} />);
      nodes.push(...renderInline(p, `p${k}-${n}`));
    });
    blocks.push(<p key={k++} dir="auto">{nodes}</p>);
  }

  return <div className="md">{blocks}</div>;
}
