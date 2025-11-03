import { useEffect, useState } from 'react';
import axios from 'axios';
import { Box, Code } from '@chakra-ui/react';

export const CodeTab = () => {
  const [code, setCode] = useState('');

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/get-code/knn')
      .then(response => {
        setCode(response.data.code);
      })
      .catch(error => {
        console.error('Error fetching code:', error);
      });
  }, []);

  return <Box><Code>{code}</Code></Box>;
};

export const ChatTab = () => {
  const [concept, setConcept] = useState('');

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/get-concept/knn')
      .then(response => {
        setConcept(response.data.concept);
      })
      .catch(error => {
        console.error('Error fetching concept:', error);
      });
  }, []);

  return <Box>{concept}</Box>;
};

export const ConceptTab = () => {
  const [concept, setConcept] = useState('');

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/get-concept/knn')
      .then(response => {
        setConcept(response.data.concept);
      })
      .catch(error => {
        console.error('Error fetching concept:', error);
      });
  }, []);

  return <Box>{concept}</Box>;
};
