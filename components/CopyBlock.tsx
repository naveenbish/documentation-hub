import { useState } from "react"

export default function CopyBlock({ text }) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex items-center space-x-2">
      <code className="bg-gray-100 px-2 py-1 rounded">{text}</code>
      <button
        onClick={copyToClipboard}
        className="text-sm text-blue-600 hover:underline"
      >
        {copied ? "Copied!" : "Copy"}
      </button>
    </div>
  )
}

