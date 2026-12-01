import { lazy, type ComponentType } from 'react'

// React.lazy for modules with named exports: lazyNamed(() => import('./Foo'), 'Foo')
export const lazyNamed = <Name extends string>(
  load: () => Promise<Record<Name, ComponentType>>,
  name: Name,
) => lazy(() => load().then((module) => ({ default: module[name] })))
