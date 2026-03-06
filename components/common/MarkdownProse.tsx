import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Href from './Href';
import Prose from './Prose';

interface Props {
  content: string;
  meta?: any;
  className?: string;
}

const MarkdownProse = ({ content, className }: Props) => {
  const components: any = {
    a: ({ href, children }: any) => {
      return (
        <Href
          href={href!}
          underline="hover"
          external={!href!.startsWith('/')}
          router={href!.startsWith('/')}
          html
        >
          {children}
        </Href>
      );
    },
  };

  return (
    <Prose className={className}>
      <ReactMarkdown components={components} remarkPlugins={[remarkGfm]} skipHtml>
        {content}
      </ReactMarkdown>
    </Prose>
  );
};

export default MarkdownProse;
