import { Box, Heading, Text, SimpleGrid, VStack } from "@chakra-ui/react";

import maiyo from "../assets/team/maiyo-febi.jpeg";
import drMarion from "../assets/team/dr-marion-borcherds.jpeg";
import nomonde from "../assets/team/nomonde-mokoena.jpeg";

const team = [
  {
    id: "nobuntu-sibisi",
    name: "Nobuntu Sibisi",
    role: "Host",
    specialty: "Leadership & Personal Development Coach",
    photo: null,
    initials: "NS",
  },
  {
    id: "maiyo-febi",
    name: "Maiyo Febi",
    role: "Coach",
    specialty: "Executive Coach & Master Facilitator",
    photo: maiyo,
  },
  {
    id: "dr-marion-borcherds",
    name: "Dr Marion Borcherds",
    role: "Expert",
    specialty: "Mental Health & Wellness",
    photo: drMarion,
  },
  {
    id: "nomonde-mokoena",
    name: "Nomonde Mokoena",
    role: "Instructor",
    specialty: "Fitness & Wellness",
    photo: nomonde,
  },
];

export default function Team() {
  return (
    <Box id="team" py={{ base: 16, md: 24 }} px={{ base: 4, md: 8 }} bg="navy.800">
      <VStack spacing={4} mb={14} textAlign="center">
        <Text
          bgGradient="linear(to-b, gold.200, gold.500, gold.600)"
          bgClip="text"
          fontWeight="bold"
          letterSpacing="widest"
          textTransform="uppercase"
          fontSize="sm"
        >
          The Experts
        </Text>
        <Heading fontFamily="heading" fontSize={{ base: "3xl", md: "4xl" }} color="white">
          Meet Our Team
        </Heading>
        <Text color="whiteAlpha.700" maxW="600px" fontSize="lg">
          Four experienced transformation coaches committed to your growth and wellbeing.
        </Text>
      </VStack>

      <SimpleGrid
        columns={{ base: 1, sm: 2, lg: 4 }}
        spacing={{ base: 6, md: 8 }}
        maxW="1400px"
        mx="auto"
      >
        {team.map((member) => (
          <TeamCard key={member.id} {...member} />
        ))}
      </SimpleGrid>
    </Box>
  );
}

function TeamCard({ name, role, specialty, photo, initials }) {
  return (
    <Box
      borderRadius="2xl"
      overflow="hidden"
      border="1px solid"
      borderColor="gold.700"
      bg="navy.700"
      transition="all 0.3s"
      _hover={{
        transform: "translateY(-6px)",
        borderColor: "gold.400",
        boxShadow: "0 12px 40px rgba(201,168,76,0.2)",
      }}
    >
      {/* Photo area */}
      <Box position="relative" w="full" h={{ base: "320px", md: "360px", lg: "380px" }}>
        {photo ? (
          <Box
            as="img"
            src={photo}
            alt={name}
            w="full"
            h="full"
            objectFit="cover"
            objectPosition="center top"
            display="block"
          />
        ) : (
          /* Placeholder with initials when no photo is available */
          <Box
            w="full"
            h="full"
            bgGradient="linear(to-br, navy.600, navy.800)"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Text
              fontSize="6xl"
              fontWeight="bold"
              color="gold.400"
              fontFamily="heading"
              opacity={0.6}
            >
              {initials}
            </Text>
          </Box>
        )}

        {/* Role badge overlay */}
        <Box
          position="absolute"
          top={3}
          left={3}
          bg="gold.500"
          color="navy.900"
          px={3}
          py={1}
          borderRadius="full"
          fontSize="xs"
          fontWeight="bold"
          letterSpacing="wide"
          textTransform="uppercase"
        >
          {role}
        </Box>

        {/* Gradient fade at bottom of image into card body */}
        <Box
          position="absolute"
          bottom={0}
          left={0}
          right={0}
          h="50%"
          bgGradient="linear(to-t, navy.700, transparent)"
        />
      </Box>

      {/* Text area */}
      <Box px={5} py={4} bg="navy.700">
        <Heading
          fontSize={{ base: "md", md: "lg" }}
          bgGradient="linear(to-b, gold.200, gold.500, gold.600)"
          bgClip="text"
          fontFamily="heading"
          mb={1}
        >
          {name}
        </Heading>
        <Text color="whiteAlpha.700" fontSize="sm" lineHeight="tall">
          {specialty}
        </Text>
      </Box>
    </Box>
  );
}
