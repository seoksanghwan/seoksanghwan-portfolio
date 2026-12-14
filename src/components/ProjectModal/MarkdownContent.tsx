import ReactMarkdown, { type Components } from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';
import 'github-markdown-css/github-markdown.css';

const components: Components = {
  p: ({ node, children }) => {
    const images = node?.children.filter((child) => child.type === 'element' && child.tagName === 'img');
    const firstImage = images?.[0];
    if (node?.children.length === 1 && firstImage?.type === 'element') {
      const caption = firstImage.properties.alt;
      return <figure>{children}{typeof caption === 'string' && caption.trim() && <figcaption>{caption}</figcaption>}</figure>;
    }
    return <p>{children}</p>;
  },
  img: ({ src, alt, title }) => <img src={src} alt={alt ?? ''} title={title} loading="lazy" decoding="async" />,
};

export function MarkdownContent({ content }: { content: string }) {
  return (
    <div className="markdown-body portfolio-markdown">
      <ReactMarkdown components={components} remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>{content}</ReactMarkdown>
    </div>
  );
}
