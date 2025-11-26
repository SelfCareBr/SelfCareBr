import { Tab as HeadlessUiTabs } from '@headlessui/react'

import { Tab } from './composition/tab'
import { TabPanel } from './composition/tab-panel'
import { TabPanels } from './composition/tab-panels'
import { TabList } from './composition/tabs-list'

export const Tabs = Object.assign(HeadlessUiTabs.Group, {
  List: TabList,
  Tab: Tab,
  Panels: TabPanels,
  Panel: TabPanel,
})
