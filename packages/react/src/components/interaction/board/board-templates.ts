export interface BoardZoneDefinition {
  label: string
  name: string
}

export interface BoardTemplate {
  areas: string[]
  zones: BoardZoneDefinition[]
}

const row = (name: string, columns: number): string => Array(columns).fill(name).join(' ')

const twice = (...names: string[]): string => names.map((name) => row(name, 2)).join(' ')

export const businessModelCanvas: BoardTemplate = {
  areas: [
    twice('partners', 'activities', 'propositions', 'relationships', 'segments'),
    twice('partners', 'resources', 'propositions', 'channels', 'segments'),
    `${row('costs', 5)} ${row('revenue', 5)}`,
  ],
  zones: [
    { label: 'Key partners', name: 'partners' },
    { label: 'Key activities', name: 'activities' },
    { label: 'Key resources', name: 'resources' },
    { label: 'Value propositions', name: 'propositions' },
    { label: 'Customer relationships', name: 'relationships' },
    { label: 'Channels', name: 'channels' },
    { label: 'Customer segments', name: 'segments' },
    { label: 'Cost structure', name: 'costs' },
    { label: 'Revenue streams', name: 'revenue' },
  ],
}

export const leanCanvas: BoardTemplate = {
  areas: [
    twice('problem', 'solution', 'proposition', 'advantage', 'segments'),
    twice('problem', 'metrics', 'proposition', 'channels', 'segments'),
    `${row('costs', 5)} ${row('revenue', 5)}`,
  ],
  zones: [
    { label: 'Problem', name: 'problem' },
    { label: 'Solution', name: 'solution' },
    { label: 'Key metrics', name: 'metrics' },
    { label: 'Unique value proposition', name: 'proposition' },
    { label: 'Unfair advantage', name: 'advantage' },
    { label: 'Channels', name: 'channels' },
    { label: 'Customer segments', name: 'segments' },
    { label: 'Cost structure', name: 'costs' },
    { label: 'Revenue streams', name: 'revenue' },
  ],
}

export const empathyMap: BoardTemplate = {
  areas: ['says thinks', 'does feels', 'pains gains'],
  zones: [
    { label: 'Says', name: 'says' },
    { label: 'Thinks', name: 'thinks' },
    { label: 'Does', name: 'does' },
    { label: 'Feels', name: 'feels' },
    { label: 'Pains', name: 'pains' },
    { label: 'Gains', name: 'gains' },
  ],
}

export const swotAnalysis: BoardTemplate = {
  areas: ['strengths weaknesses', 'opportunities threats'],
  zones: [
    { label: 'Strengths', name: 'strengths' },
    { label: 'Weaknesses', name: 'weaknesses' },
    { label: 'Opportunities', name: 'opportunities' },
    { label: 'Threats', name: 'threats' },
  ],
}

export const kanban: BoardTemplate = {
  areas: ['todo doing done'],
  zones: [
    { label: 'To do', name: 'todo' },
    { label: 'In progress', name: 'doing' },
    { label: 'Done', name: 'done' },
  ],
}

export const boardTemplates = {
  businessModelCanvas,
  empathyMap,
  kanban,
  leanCanvas,
  swotAnalysis,
} as const
