import {useActivePlugin} from '@docusaurus/plugin-content-docs/client'
import {usePluginData} from '@docusaurus/useGlobalData'
import type {HubData, SpaceEntry} from './plugin.ts'

/**
 * The space whose pages are open, or nothing on pages outside every space, such as the landing page.
 */
export function useActiveSpace(): SpaceEntry | undefined {
  const pluginId = useActivePlugin()?.pluginId
  const {spaces} = usePluginData('docs-hub') as HubData
  return spaces.find(space => space.id === pluginId)
}
