import { gfmToMarkdown } from 'mdast-util-gfm'
import { toMarkdown } from 'mdast-util-to-markdown'
import type { Code, Content, Heading, List, ListItem, Paragraph, Root, Text } from 'mdast'

type HeadingLevel = 1 | 2 | 3

function createText(value: string): Text {
  return { type: 'text', value }
}

export function createHeading(depth: HeadingLevel, value: string): Heading {
  return {
    type: 'heading',
    depth,
    children: [createText(value)],
  }
}

export function createParagraph(value: string): Paragraph {
  return {
    type: 'paragraph',
    children: [createText(value)],
  }
}

function createListItem(value: string, checked: boolean | null = null): ListItem {
  return {
    type: 'listItem',
    spread: false,
    checked,
    children: [createParagraph(value)],
  }
}

export function createBulletList(items: readonly string[]): List {
  return {
    type: 'list',
    ordered: false,
    spread: false,
    children: items.map(item => createListItem(item)),
  }
}

export function createChecklist(items: readonly string[]): List {
  return {
    type: 'list',
    ordered: false,
    spread: false,
    children: items.map(item => createListItem(item, false)),
  }
}

export function createOrderedList(items: readonly string[]): List {
  return {
    type: 'list',
    ordered: true,
    start: 1,
    spread: false,
    children: items.map(item => createListItem(item)),
  }
}

export function createCodeBlock(language: string, value: string): Code {
  return {
    type: 'code',
    lang: language,
    meta: null,
    value,
  }
}

export function renderMarkdown(nodes: readonly Content[]): string {
  const tree: Root = {
    type: 'root',
    children: [...nodes],
  }

  return `${toMarkdown(tree, {
    bullet: '-',
    fence: '`',
    fences: true,
    incrementListMarker: false,
    extensions: [gfmToMarkdown()],
  })}\n`
}
