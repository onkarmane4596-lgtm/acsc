"use client";

import Link from "@tiptap/extension-link";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  FiBold,
  FiCode,
  FiCornerDownLeft,
  FiItalic,
  FiLink,
} from "react-icons/fi";
import { MdFormatListBulleted, MdFormatListNumbered } from "react-icons/md";

export default function RichTextEditor({ value, onChange }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({
        openOnClick: false,
      }),
    ],
    content: value,

    // ✅ REQUIRED for Next.js SSR
    immediatelyRender: false,

    onUpdate({ editor }) {
      onChange(editor.getHTML());
    },
  });

  if (!editor) return null;

  const addLink = () => {
    const url = prompt("Enter URL");
    if (url) {
      editor.chain().focus().setLink({ href: url }).run();
    }
  };

  return (
    <div className="border rounded-xl bg-white shadow-sm">

      {/* TOOLBAR (WordPress style) */}
      <div className="flex flex-wrap gap-1 border-b bg-gray-50 p-2 rounded-t-xl">

        <ToolBtn onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive("bold")}>
          <FiBold />
        </ToolBtn>

        <ToolBtn onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive("italic")}>
          <FiItalic />
        </ToolBtn>

        <ToolBtn onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>
          H2
        </ToolBtn>

        <ToolBtn onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}>
          H3
        </ToolBtn>

        <ToolBtn onClick={() => editor.chain().focus().toggleBulletList().run()} active={editor.isActive("bulletList")}>
          <MdFormatListBulleted size={18} />
        </ToolBtn>

        <ToolBtn onClick={() => editor.chain().focus().toggleOrderedList().run()} active={editor.isActive("orderedList")}>
          <MdFormatListNumbered size={18} />
        </ToolBtn>

        <ToolBtn onClick={addLink} active={editor.isActive("link")}>
          <FiLink />
        </ToolBtn>

        <ToolBtn onClick={() => editor.chain().focus().toggleBlockquote().run()}>
          ❝
        </ToolBtn>

        <ToolBtn onClick={() => editor.chain().focus().toggleCodeBlock().run()}>
          <FiCode />
        </ToolBtn>

        <ToolBtn onClick={() => editor.chain().focus().setHardBreak().run()}>
          <FiCornerDownLeft />
        </ToolBtn>
      </div>

      {/* EDITOR AREA */}
      <div className="p-4 min-h-[350px] max-w-none [&_.tiptap]:outline-none [&_.tiptap_ul]:list-disc [&_.tiptap_ul]:pl-8 [&_.tiptap_ol]:list-decimal [&_.tiptap_ol]:pl-8 [&_.tiptap_li]:mb-1 [&_.tiptap_p]:mb-2">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}

/* ---------- TOOL BUTTON ---------- */
function ToolBtn({ children, onClick, active }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-2 rounded text-sm border
        ${active ? "bg-blue-600 text-white" : "bg-white hover:bg-gray-100"}
      `}
    >
      {children}
    </button>
  );
}
