import {
  Box,
  Heading,
  Text,
  SimpleGrid,
  VStack,
  Avatar,
  Badge,
} from "@chakra-ui/react";

const team = [
  {
    name: "Nobuntu Sibisi",
    role: "Host: Leadership and Personal Development Coach",
    initials: "NS",
  },
  {
    name: "Maiyo Febi",
    role: "Executive Coach and Master Facilitator",
    initials: "MF",
  },
  {
    name: "Dr Marion Borcherds",
    role: "Mental Health and Wellness Expert",
    initials: "MB",
  },
  {
    name: "Nomonde Mokoena",
    role: "Fitness & Wellness Instructor",
    initials: "NM",
  },
];

export default function Team() {
  return (
    <Box id="team" py={{ base: 16, md: 24 }} px={{ base: 4, md: 8 }} bg="navy.800">
      <VStack spacing={4} mb={12} textAlign="center">
        <Text
          color="gold.400"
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

      <SimpleGrid columns={{ base: 1, sm: 2, md: 4 }} spacing={8} maxW="1100px" mx="auto">
        {team.map((member) => (
          <TeamCard key={member.name} {...member} />
        ))}
      </SimpleGrid>
    </Box>
  );
}

function TeamCard({ name, role, initials, photo }) {
  return (
    <VStack
      bg="navy.700"
      border="1px solid"
      borderColor="gold.700"
      borderRadius="2xl"
      p={6}
      spacing={4}
      textAlign="center"
      transition="all 0.3s"
      _hover={{
        transform: "translateY(-4px)",
        borderColor: "gold.400",
        boxShadow: "0 8px 30px rgba(201,168,76,0.15)",
      }}
    >
      <Avatar
        name={name}
        src={photo}
        size="xl"
        bg="gold.500"
        color="navy.900"
        fontWeight="bold"
        border="3px solid"
        borderColor="gold.400"
      />
      <VStack spacing={1}>
        <Heading fontSize="md" color="gold.300" fontFamily="heading">
          {name}
        </Heading>
        <Text color="whiteAlpha.700" fontSize="xs" lineHeight="tall">
          {role}
        </Text>
      </VStack>
    </VStack>
  );
}
