// We can remove the useState and CSS import for now
// import { useState } from 'react'
// import './App.css'

// Import Chakra UI components for testing
import { Box, Heading, Button } from '@chakra-ui/react'

function App() {

  return (
    <Box p={8} maxW="1200px" mx="auto">
      <Heading as="h1" size="xl" mb={4}>
        Welcome to AI Sandbox!
      </Heading>
      <Button colorScheme="blue">
        This Chakra Button Works!
      </Button>
    </Box>
  )
}

export default App
