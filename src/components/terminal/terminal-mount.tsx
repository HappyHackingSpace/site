import { getTerminalData } from '@/lib/terminal-data'
import { Terminal } from './terminal'

export async function TerminalMount() {
  return <Terminal data={await getTerminalData()} />
}
