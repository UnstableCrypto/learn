interface CodeBlockProps {
  code: string
  language?: string
}

export default function CodeBlock({ code, language = 'solidity' }: CodeBlockProps) {
  return (
    <pre>
      <code>{code}</code>
    </pre>
  )
}