import {
  Box,
  Heading,
  Text,
  Button,
  VStack,
  HStack,
  Badge,
} from "@chakra-ui/react";
import { Link as ScrollLink } from "react-scroll";

export default function Hero() {
  return (
    <Box
      id="hero"
      minH="100vh"
      bgGradient="linear(to-br, navy.800, navy.600, navy.800)"
      display="flex"
      alignItems="center"
      justifyContent="center"
      textAlign="center"
      px={4}
      pt={{ base: 28, md: 36 }}
      position="relative"
      overflow="hidden"
    >
      {/* Decorative circles */}
      <Box
        position="absolute"
        top="-100px"
        right="-100px"
        w="400px"
        h="400px"
        borderRadius="full"
        border="1px solid"
        borderColor="gold.700"
        opacity={0.15}
      />
      <Box
        position="absolute"
        bottom="-80px"
        left="-80px"
        w="300px"
        h="300px"
        borderRadius="full"
        border="1px solid"
        borderColor="gold.700"
        opacity={0.1}
      />

      <VStack spacing={6} maxW="800px" zIndex={1}>
        <Badge
          bg="gold.500"
          color="navy.900"
          px={4}
          py={1}
          borderRadius="full"
          fontSize="xs"
          letterSpacing="widest"
          textTransform="uppercase"
          fontWeight="bold"
        >
          Consulting · Coaching · Training
        </Badge>

        <Heading
          fontFamily="heading"
          fontSize={{ base: "4xl", md: "6xl" }}
          fontWeight="bold"
          color="white"
          lineHeight="shorter"
        >
          Transform Your Life &amp;{" "}
          <Text
            as="span"
            bgGradient="linear(to-b, gold.200, gold.500, gold.600)"
            bgClip="text"
          >
            Lead with Purpose
          </Text>
        </Heading>

        <Text fontSize={{ base: "lg", md: "xl" }} color="whiteAlpha.800" maxW="600px">
          Release limiting beliefs. Reclaim your power. Redesign your future.
          Join Zandelisa for transformational experiences that unlock your full potential.
        </Text>

        <HStack spacing={4} pt={2} flexWrap="wrap" justify="center">
          <ScrollLink to="services" smooth duration={500} offset={-80}>
            <Button variant="gold" size="lg" px={8}>
              Explore Services
            </Button>
          </ScrollLink>
          <ScrollLink to="contact" smooth duration={500} offset={-80}>
            <Button variant="outline_gold" size="lg" px={8}>
              Get in Touch
            </Button>
          </ScrollLink>
        </HStack>

        <HStack spacing={8} pt={6} color="whiteAlpha.600" fontSize="sm">
          <VStack spacing={0}>
            <Text
              fontWeight="bold"
              fontSize="2xl"
              bgGradient="linear(to-b, gold.200, gold.500, gold.600)"
              bgClip="text"
            >10+</Text>
            <Text>Years Experience</Text>
          </VStack>
          <Box w="1px" h="40px" bg="whiteAlpha.300" />
          <VStack spacing={0}>
            <Text
              fontWeight="bold"
              fontSize="2xl"
              bgGradient="linear(to-b, gold.200, gold.500, gold.600)"
              bgClip="text"
            >500+</Text>
            <Text>Lives Transformed</Text>
          </VStack>
          <Box w="1px" h="40px" bg="whiteAlpha.300" />
          <VStack spacing={0}>
            <Text
              fontWeight="bold"
              fontSize="2xl"
              bgGradient="linear(to-b, gold.200, gold.500, gold.600)"
              bgClip="text"
            >4</Text>
            <Text>Expert Coaches</Text>
          </VStack>
        </HStack>
      </VStack>
    </Box>
  );
}
