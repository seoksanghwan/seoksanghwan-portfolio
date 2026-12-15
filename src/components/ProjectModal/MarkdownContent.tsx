import ReactMarkdown, { type Components } from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';
import 'github-markdown-css/github-markdown.css';

// With no caption, Notion-to-Markdown uses the attachment filename as alt text.
function imageCaption(value: unknown): string {
  if (typeof value !== 'string') return '';
  const caption = value.trim();
  return /^Screenshot[_\s-]+\d{4}-\d{2}-\d{2}(?:[_\s-][^/]+)?\.(?:png|jpe?g|webp)$/i.test(caption)
    ? ''
    : caption;
}

const components: Components = {
  p: ({ node, children }) => {
    const images = node?.children.filter((child) => child.type === 'element' && child.tagName === 'img');
    const firstImage = images?.[0];
    if (node?.children.length === 1 && firstImage?.type === 'element') {
      const caption = imageCaption(firstImage.properties.alt);
      return <figure>{children}{caption && <figcaption>{caption}</figcaption>}</figure>;
    }
    return <p>{children}</p>;
  },
  img: ({ src, alt, title }) => <img src={src} alt={imageCaption(alt) || '프로젝트 작업 화면'} title={title} loading="lazy" decoding="async" />,
};

export function MarkdownContent({ content }: { content: string }) {
  return (
    <div className="markdown-body portfolio-markdown">
      <ReactMarkdown components={components} remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>{content}</ReactMarkdown>
    </div>
  );
}
