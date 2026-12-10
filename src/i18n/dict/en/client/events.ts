export const events = {
  search: {
    label: 'Search every event',
    noHits: 'No event mentions “{q}”.'
  },
  archive: {
    // Screen reader label of one week cell: event titles, then the week.
    cell: '{titles}, week {week} of {year}',
    empty: 'Point at a lit cell.',
    // Column labels under the archive map, kept short and lowercase.
    months: { jan: 'jan', feb: 'feb', mar: 'mar', apr: 'apr', may: 'may', jun: 'jun', jul: 'jul', aug: 'aug', sep: 'sep', oct: 'oct', nov: 'nov', dec: 'dec' }
  }
}
