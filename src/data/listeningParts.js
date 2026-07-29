import { listeningPart3Sets } from './listeningPart3Sets'
import { listeningPart4Sets } from './listeningPart4Sets'

export const listeningParts = [
  {
    id: 'listening-part-3',
    label: 'Part 3',
    title: 'Conversations',
    description: 'Câu hỏi nghe hiểu theo nhóm 3 câu, không audio và không transcript.',
    available: true,
    sets: listeningPart3Sets,
  },
  {
    id: 'listening-part-4',
    label: 'Part 4',
    title: 'Talks',
    description: 'Câu hỏi nghe hiểu theo nhóm 3 câu, không audio và không transcript.',
    available: true,
    sets: listeningPart4Sets,
  },
]
