'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Strike from '@tiptap/extension-strike'


const Tiptap = () => {
    const editor = useEditor({
        extensions: [StarterKit,Strike],
        content: '<p>Hello World! 🌎️</p>',
        autofocus: true,
        // Don't render immediately on the server to avoid SSR issues
        immediatelyRender: false,
        editorProps: {
            attributes: {
                class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none',
            },
        },
    })

    return <EditorContent editor={editor} />
}

export default Tiptap