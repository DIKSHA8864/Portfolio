import {
  BarChart3, Bot, Brain, Code2, Cpu, Database, LayoutTemplate, Layers,
  MessagesSquare, Plug, Server, Sparkles, Terminal, Workflow, Wrench,
} from 'lucide-react'

// Icon names used in data/portfolio.js map to these components.
export const icons = {
  BarChart3, Bot, Brain, Code2, Cpu, Database, LayoutTemplate, Layers,
  MessagesSquare, Plug, Server, Sparkles, Terminal, Workflow, Wrench,
}

export const getIcon = (name) => icons[name] ?? Code2
