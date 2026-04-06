// app/chat/components/MessageBubble.tsx
// individual message bubble

import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { Message } from "@/types"

interface Props {
  message: Message
}

export default function MessageBubble({ message }: Props) {
  const isUser = message.role === "user"

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed bg-indigo-500 text-white rounded-br-sm whitespace-pre-wrap">
          {/* 👆 whitespace-pre-wrap preserves line breaks */}
          {message.content}
        </div>
      </div>
    )
  }

  // Assistant — plain text with Markdown support
  return (
    <div className="flex justify-start gap-3">
      {/* Avatar */}
      <div className="w-8 h-8 rounded-full bg-indigo-500 text-white text-xs flex items-center justify-center shrink-0 mt-1">
        AI
      </div>

      {/* Markdown rendered content */}
      <div className="text-sm leading-relaxed text-gray-800 pt-1 max-w-[80%] prose prose-sm prose-indigo">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            // Headings
            h1: ({ children }) => <h1 className="text-xl font-bold mt-4 mb-2">{children}</h1>,
            h2: ({ children }) => <h2 className="text-lg font-bold mt-3 mb-2">{children}</h2>,
            h3: ({ children }) => <h3 className="text-base font-bold mt-2 mb-1">{children}</h3>,

            // Paragraph
            p: ({ children }) => <p className="mb-3 last:mb-0">{children}</p>,

            // Bold and italic
            strong: ({ children }) => <strong className="font-semibold text-gray-900">{children}</strong>,
            em: ({ children }) => <em className="italic">{children}</em>,

            // Inline code
            code: ({ children, className }) => {
              const isBlock = !!className
              if (isBlock) {
                return (
                  <code className={className}>{children}</code>
                )
              }
              return (
                <code className="bg-gray-100 text-indigo-600 px-1.5 py-0.5 rounded text-xs font-mono">
                  {children}
                </code>
              )
            },

            // Code block
            pre: ({ children }) => (
              <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-xs font-mono my-3">
                {children}
              </pre>
            ),

            // Lists
            ul: ({ children }) => <ul className="list-disc list-outside pl-5 mb-3 space-y-1">{children}</ul>,
            ol: ({ children }) => <ol className="list-decimal list-outside pl-5 mb-3 space-y-1">{children}</ol>,
            li: ({ children }) => <li className="text-gray-800">{children}</li>,

            // Blockquote
            blockquote: ({ children }) => (
              <blockquote className="border-l-4 border-indigo-300 pl-4 italic text-gray-600 my-3">
                {children}
              </blockquote>
            ),

            // Horizontal rule
            hr: () => <hr className="border-gray-200 my-4" />,

            // Links
            a: ({ href, children }) => (
              <a href={href} target="_blank" rel="noopener noreferrer" className="text-indigo-500 underline hover:text-indigo-700">
                {children}
              </a>
            ),

            // Table (GFM)
            table: ({ children }) => (
              <div className="overflow-x-auto my-3">
                <table className="min-w-full border border-gray-200 rounded-lg text-xs">
                  {children}
                </table>
              </div>
            ),
            thead: ({ children }) => <thead className="bg-gray-100">{children}</thead>,
            th: ({ children }) => <th className="px-3 py-2 text-left font-semibold border-b border-gray-200">{children}</th>,
            td: ({ children }) => <td className="px-3 py-2 border-b border-gray-100">{children}</td>,
          }}
        >
          {message.content}
        </ReactMarkdown>
      </div>
    </div>
  )
}