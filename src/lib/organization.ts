// Official registration details. Google for Nonprofits and other reviewers
// match these against the registry, so keep them verbatim.
export const org = {
  legalName: 'Mezopotamya Teknoloji, Bilim ve Kültür Derneği',
  publicName: 'Happy Hacking Space',
  shortName: 'HHS',
  registryLabel: 'Kütük No',
  registryNumber: '21-020-179',
  email: 'team@happyhacking.space',
  url: 'https://happyhacking.space/',
  address: {
    lines: [
      'Talaytepe Mah. 4009/1 Sokak',
      'Ay Yapi Corner Ofis A Blok',
      'Dis Kapi No: 4A Ic Kapi No: 4',
      'Diyarbakir, Turkey 21070'
    ],
    locality: 'Diyarbakir',
    postalCode: '21070',
    countryCode: 'TR'
  }
} as const

export const registry = `${org.registryLabel}: ${org.registryNumber}`

export const identityStatement = `${org.publicName} is the public name of ${org.legalName}, a nonprofit association registered in Türkiye (${registry}).`
