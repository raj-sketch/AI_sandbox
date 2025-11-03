import { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Box,
  Grid,
  GridItem,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
  Button,
  Text,
} from '@chakra-ui/react';

const VisualizeTab = () => {
  const [kValue, setKValue] = useState(3);
  const [classificationResult, setClassificationResult] = useState('');

  useEffect(() => {
    const classifyPoint = async () => {
      try {
        const response = await axios.post('http://127.0.0.1:8000/api/classify', {
          k: kValue,
        });
        setClassificationResult(response.data.result);
      } catch (error) {
        console.error('Error classifying point:', error);
      }
    };

    classifyPoint();
  }, [kValue]);

  return (
    <Grid templateColumns="repeat(2, 1fr)" gap={6}>
      <GridItem w="100%" h="400px" bg="gray.200">
        {/* This is where the D3.js visualization will go */}
      </GridItem>
      <GridItem w="100%">
        <Box>
          <Text>k: {kValue}</Text>
          <Slider
            aria-label="k-slider"
            defaultValue={3}
            min={1}
            max={10}
            onChange={(val) => setKValue(val)}
          >
            <SliderTrack>
              <SliderFilledTrack />
            </SliderTrack>
            <SliderThumb />
          </Slider>
        </Box>
        <Button mt={4}>Add Point</Button>
        <Box mt={4}>
          <Text>Classification Result: {classificationResult}</Text>
        </Box>
      </GridItem>
    </Grid>
  );
};

export default VisualizeTab;
