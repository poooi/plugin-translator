import { sync } from 'glob'
import path from 'path'
import { outputJson, readJson } from 'fs-extra'
import Bluebird from 'bluebird'
import { merge } from 'lodash'

import { LOCALES } from './kc3'

/**
 * Merges every category in i18n-source into one i18n file per generated locale
 */
const mergeLocale = async (locale: string): Promise<void> => {
  const files = sync(path.resolve(global.ROOT, `./i18n-source/**/${locale}.json`))
  const data: Record<string, string>[] = await Bluebird.map<string, Record<string, string>>(
    files,
    (file) => readJson(file),
  )
  const final = merge({}, ...data) as Record<string, string>

  await outputJson(path.resolve(global.ROOT, `./i18n/${locale}.json`), final, {
    replacer: Object.keys(final).sort(),
  })
}

const mergeJson = async (): Promise<void> => {
  await Bluebird.each(LOCALES, ({ locale }) => mergeLocale(locale))
}

export default mergeJson
