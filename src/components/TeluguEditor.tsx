import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import TextStyle from '@tiptap/extension-text-style'
import Color from '@tiptap/extension-color'

interface Props {
  value: string
  onChange: (val: string) => void
  readOnly?: boolean
}

export default function TeluguEditor({ value, onChange, readOnly = false }: Props) {

  const editor = useEditor({
    extensions: [
      StarterKit,
      TextStyle,
      Color,
      Placeholder.configure({
        placeholder: 'Type Tinglish here...'
      })
    ],
    content: value,
    editable: !readOnly,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML())
    }
  })

  if (!editor) return null

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
      
      {/* ✅ STEP 6 — TOOLBAR ADDED HERE */}
      {!readOnly && (
        <div style={{ marginBottom: '10px' }}>
          <button onClick={() => editor.chain().focus().toggleBold().run()}>
            Bold
          </button>

          <button onClick={() => editor.chain().focus().toggleItalic().run()}>
            Italic
          </button>

          <button onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}>
            H1
          </button>

          <button onClick={() => editor.chain().focus().toggleBulletList().run()}>
            Bullet List
          </button>
        </div>
      )}

      <EditorContent editor={editor} />
    </div>
  )
}