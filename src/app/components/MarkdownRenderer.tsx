import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

interface Props {
  content: string;
}

export default function MarkdownRenderer({ content }: Props) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeHighlight]}
      components={{
        h1: ({ children }) => (
          <h1 className="text-xl font-bold text-white mb-3 mt-4">{children}</h1>
        ),
        h2: ({ children }) => (
          <h2 className="text-lg font-semibold text-purple-300 mb-2 mt-4">{children}</h2>
        ),
        h3: ({ children }) => (
          <h3 className="text-base font-semibold text-cyan-300 mb-2 mt-3">{children}</h3>
        ),
        p: ({ children }) => (
          <p className="text-sm leading-relaxed text-gray-100 mb-3 last:mb-0">{children}</p>
        ),
        ul: ({ children }) => (
          <ul className="list-disc list-inside space-y-1 mb-3 text-sm text-gray-200 pl-2">{children}</ul>
        ),
        ol: ({ children }) => (
          <ol className="list-decimal list-inside space-y-1 mb-3 text-sm text-gray-200 pl-2">{children}</ol>
        ),
        li: ({ children }) => (
          <li className="text-sm text-gray-200 leading-relaxed">{children}</li>
        ),
        code: ({ inline, children, className, ...props }: any) => {
          if (inline) {
            return (
              <code className="bg-purple-900/50 text-cyan-300 px-1.5 py-0.5 rounded text-xs font-mono border border-purple-500/30">
                {children}
              </code>
            );
          }
          return (
            <code className={`${className || ""} text-xs`} {...props}>
              {children}
            </code>
          );
        },
        pre: ({ children }) => (
          <pre className="bg-slate-900 border border-purple-500/20 rounded-xl p-4 overflow-x-auto mb-3 text-xs">
            {children}
          </pre>
        ),
        blockquote: ({ children }) => (
          <blockquote className="border-l-4 border-purple-500 pl-4 my-3 text-gray-300 italic">
            {children}
          </blockquote>
        ),
        strong: ({ children }) => (
          <strong className="font-semibold text-white">{children}</strong>
        ),
        em: ({ children }) => (
          <em className="italic text-gray-300">{children}</em>
        ),
        table: ({ children }) => (
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">{children}</table>
          </div>
        ),
        th: ({ children }) => (
          <th className="border border-purple-500/30 bg-purple-900/30 px-3 py-2 text-left text-xs font-semibold text-purple-300">
            {children}
          </th>
        ),
        td: ({ children }) => (
          <td className="border border-purple-500/20 px-3 py-2 text-xs text-gray-300">
            {children}
          </td>
        ),
        hr: () => <hr className="border-purple-500/20 my-4" />,
        a: ({ href, children }) => (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:text-cyan-300 underline transition-colors"
          >
            {children}
          </a>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
