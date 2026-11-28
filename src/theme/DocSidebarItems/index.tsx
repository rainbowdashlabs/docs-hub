import Link from '@docusaurus/Link'
import DocSidebarItems from '@theme-init/DocSidebarItems'
import type DocSidebarItemsType from '@theme/DocSidebarItems'
import type {ComponentProps, ReactNode} from 'react'
import {useActiveSpace} from '../../activeSpace.ts'

/**
 * The name of the space at the top of its sidebar, with a way back to all spaces and links to the
 * space's repository and Javadoc, so it is always clear which project's docs are open.
 */
function SpaceHeader(): ReactNode {
  const space = useActiveSpace()
  if (space === undefined) return null
  const links = [
    ...(space.repository === undefined ? [] : [{label: 'GitHub', href: space.repository}]),
    ...space.javadoc,
  ]
  return (
    <li className="hub-space-header">
      <Link className="hub-space-header__all" to="/">All docs</Link>
      <Link className="hub-space-header__title" to={space.to}>{space.title}</Link>
      {links.length > 0 && (
        <span className="hub-space-header__links">
          {links.map(link => (
            <a key={link.href} className="hub-space-header__link" href={link.href}>{link.label}</a>
          ))}
        </span>
      )}
    </li>
  )
}

/**
 * The sidebar items as usual, headed by the space name on the top level.
 */
export default function DocSidebarItemsWrapper(props: ComponentProps<typeof DocSidebarItemsType>): ReactNode {
  return (
    <>
      {props.level === 1 && <SpaceHeader/>}
      <DocSidebarItems {...props}/>
    </>
  )
}
