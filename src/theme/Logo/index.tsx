import Link from '@docusaurus/Link'
import useBaseUrl from '@docusaurus/useBaseUrl'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import {useThemeConfig} from '@docusaurus/theme-common'
import type {Props} from '@theme/Logo'
import type {ReactNode} from 'react'
import {useActiveSpace} from '../../activeSpace.ts'

/**
 * The navbar logo and title, showing the logo of the open space when it has one and the hub's
 * logo everywhere else.
 */
export default function Logo({imageClassName, titleClassName, ...props}: Props): ReactNode {
  const {siteConfig: {title}} = useDocusaurusContext()
  const {navbar: {title: navbarTitle, logo: hubLogo}} = useThemeConfig()
  const logo = useActiveSpace()?.logo ?? hubLogo
  const home = useBaseUrl('/')
  const src = useBaseUrl(logo?.src ?? '')
  const image = logo && <img src={src} alt={logo.alt ?? (navbarTitle ? '' : title)}/>
  return (
    <Link to={home} {...props}>
      {image && (imageClassName ? <div className={imageClassName}>{image}</div> : image)}
      {navbarTitle != null && <b className={titleClassName}>{navbarTitle}</b>}
    </Link>
  )
}
