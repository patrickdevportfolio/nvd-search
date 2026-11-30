import type { AffectedItem } from '../models.types'
import type { CpeMatch, NvdCve } from '../nvd.types'

function formatVersions(match: CpeMatch, version: string) {
  const limits = [
    match.versionStartIncluding && 'From ' + match.versionStartIncluding,
    match.versionStartExcluding && 'After ' + match.versionStartExcluding,
    match.versionEndIncluding && 'Through ' + match.versionEndIncluding,
    match.versionEndExcluding && 'Before ' + match.versionEndExcluding,
  ].filter(Boolean)

  if (limits.length) {
    return limits.join(' · ')
  }

  if (version && version !== '*' && version !== '-') {
    return version
  }

  return 'Version not specified'
}

export function mapAffectedProducts(cve: NvdCve): AffectedItem[] {
  const configured = (cve.configurations ?? [])
    .flatMap(({ nodes }) => nodes)
    .flatMap(({ cpeMatch }) => cpeMatch)
    .filter(({ vulnerable }) => vulnerable)
    .flatMap((match) => {
      const parts = match.criteria.match(/(?:\\.|[^:\\])+/g) ?? []
      const [, , , vendor, product, version = ''] = parts

      if (!vendor || !product) {
        return []
      }

      return [
        {
          name: (vendor + ' / ' + product).replaceAll('_', ' ').replace(/\\(.)/g, '$1'),
          versions: formatVersions(match, version),
        },
      ]
    })

  const fallback = () =>
    (cve.affected ?? []).flatMap(({ affectedData = [] }) =>
      affectedData.flatMap(({ vendor, product, versions }) => {
        if (!product || product === 'n/a') {
          return []
        }

        return [
          {
            name: [vendor, product]
              .filter((part) => part && part !== 'n/a')
              .join(' / '),
            versions:
              typeof versions === 'string' && versions.trim()
                ? versions.trim()
                : 'Version not specified',
          },
        ]
      }),
    )

  const products = configured.length ? configured : fallback()

  return [
    ...new Map(
      products.map((product) => [
        JSON.stringify([product.name, product.versions]),
        product,
      ]),
    ).values(),
  ]
}
