export const oak = {
  flatAria: 'An oak grown from {weeks} weeks of HHS: a branch per project, a leaf per merged pull request.',
  now: 'now',
  replay: 'replay the weeks',
  arrowKeys: 'arrow keys work',
  weekAria: 'The oak as it was in the week of {week}',
  nowAria: 'Now',
  noEvent: 'No event that week.',
  merged: '{n} merged.',
  findLeaves: 'find your leaves',
  placeholder: 'your GitHub username',
  count: {
    leaves: { one: '1 leaf', other: '{n} leaves' },
    people: { one: '1 person', other: '{n} people' },
    pullRequests: { one: '1 pull request', other: '{n} pull requests' },
    projects: { one: '1 project', other: '{n} projects' }
  },
  // <repo/> is the repository name.
  repoLeaves: '<repo/>: {leaves} from {people} since {since}. Its branch is lit.',
  repoEmpty: 'Nothing merged into {repo} yet.',
  // <login/> is a GitHub username; {repos} a list of up to three repositories.
  mine: '<login/> grew {leaves} on {repos} since {since}. They are lit.',
  moreRepos: '{repos} and {n} more',
  mineEmpty: 'No leaves from {login} yet. Yours sprouts the week your first pull request is merged. <a>Pick something up</a>',
  sprouted: 'just sprouted: {who} {what} {repo}',
  hover: {
    weekOf: 'Week of {week}',
    merge: '{who} merged a pull request into {repo}.',
    mergeFoot: 'one leaf, one merge. click to open the project',
    repo: '{pullRequests} merged by {people} since {since}.',
    repoFoot: 'a branch per project. click to open it',
    year: '{projects} got a first merge this year. Each is a branch off this limb.',
    yearFoot: 'a limb per year',
    series: '{count} meetups since {since}. The root grows a little after every one.',
    seriesFoot: 'a root per meetup series. click for events',
    acorn: 'an acorn: a {kind}. click to open it',
    acornKinds: { workshop: 'workshop', hackathon: 'hackathon', event: 'talk or one-off event' },
    wood: 'This wood grew in the week of {week}',
    woodEmpty: 'The trunk thickens every week, events or not.',
    woodFoot: '{n} weeks since the first event'
  }
}
