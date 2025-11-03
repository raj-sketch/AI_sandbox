import {
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
} from '@chakra-ui/react';
import VisualizeTab from './VisualizeTab';
import { CodeTab, ChatTab, ConceptTab } from './AIPoweredTabs';

const KNN_Module = () => {
  return (
    <Tabs>
      <TabList>
        <Tab>Visualize</Tab>
        <Tab>Code</Tab>
        <Tab>AI Q&A</Tab>
        <Tab>Core Concept</Tab>
      </TabList>

      <TabPanels>
        <TabPanel>
          <VisualizeTab />
        </TabPanel>
        <TabPanel>
          <CodeTab />
        </TabPanel>
        <TabPanel>
          <ChatTab />
        </TabPanel>
        <TabPanel>
          <ConceptTab />
        </TabPanel>
      </TabPanels>
    </Tabs>
  );
};

export default KNN_Module;
