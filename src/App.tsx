import { Box, Heading } from '@chakra-ui/react';
import KNN_Module from './components/KNN_Module';
import './App.css';

function App() {
  return (
    <Box>
      <Heading as="h1" size="xl" textAlign="center" my={8}>
        AI Sandbox
      </Heading>
      <KNN_Module />
    </Box>
  );
}

export default App;
