import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';
import 'github-markdown-css/github-markdown.css';

export function MarkdownContent({ content }: { content: string }) {
  return (
    <div className="markdown-body portfolio-markdown">
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>{content}</ReactMarkdown>
    </div>
  );
}
