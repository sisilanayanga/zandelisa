import {
  Box,
  Heading,
  Text,
  SimpleGrid,
  VStack,
  Icon,
  Badge,
} from "@chakra-ui/react";
import { FaUsers, FaBrain, FaChalkboardTeacher, FaHandshake, FaSpa, FaStar } from "react-icons/fa";

const services = [
  {
    icon: FaBrain,
    title: "Executive Coaching",
    description:
      "One-on-one coaching sessions designed to unlock leadership potential, overcome self-limiting beliefs, and build lasting confidence.",
    badge: "Most Popular",
  },
  {
    icon: FaChalkboardTeacher,
    title: "Corporate Training",
    description:
      "Tailored workshops and training programmes that build high-performance teams and foster a culture of continuous growth.",
  },
  {
    icon: FaSpa,
    title: "Wellness Retreats",
    description:
      "Immersive 2-3 night retreat experiences combining wellness, coaching, and personal development in a tranquil setting.",
    badge: "Upcoming",
  },
  {
    icon: FaUsers,
    title: "Group Workshops",
    description:
      "Dynamic group sessions covering leadership, mental resilience, and self-development for organisations and communities.",
  },
  {
    icon: FaHandshake,
    title: "Consulting Services",
    description:
      "Strategic consulting for businesses and leaders seeking clarity, direction, and governance excellence.",
  },
  {
    icon: FaStar,
    title: "Personal Development",
    description:
      "Structured programmes that help individuals redesign their lives — professionally, emotionally, and spiritually.",
  },
];

export default function Services() {
  return (
    <Box id="services" py={{ base: 16, md: 24 }} px={{ base: 4, md: 8 }} bg="navy.600">
      <VStack spacing={4} mb={12} textAlign="center">
        <Text
          color="gold.400"
          fontWeight="bold"
          letterSpacing="widest"
          textTransform="uppercase"
          fontSize="sm"
        >
          What We Offer
        </Text>
        <Heading
          fontFamily="heading"
          fontSize={{ base: "3xl", md: "4xl" }}
          color="white"
        >
          Our Services
        </Heading>
        <Text color="whiteAlpha.700" maxW="600px" fontSize="lg">
          Comprehensive programmes designed to transform individuals, teams, and organisations.
        </Text>
      </VStack>

      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6} maxW="1200px" mx="auto">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </SimpleGrid>
    </Box>
  );
}

function ServiceCard({ icon, title, description, badge }) {
  return (
    <Box
      bg="navy.700"
      border="1px solid"
      borderColor="gold.700"
      borderRadius="xl"
      p={6}
      position="relative"
      transition="all 0.3s"
      _hover={{
        transform: "translateY(-4px)",
        borderColor: "gold.400",
        boxShadow: "0 8px 30px rgba(201,168,76,0.15)",
      }}
    >
      {badge && (
        <Badge
          position="absolute"
          top={3}
          right={3}
          bg="gold.500"
          color="navy.900"
          fontSize="xs"
          fontWeight="bold"
          px={2}
          borderRadius="full"
        >
          {badge}
        </Badge>
      )}
      <VStack align="start" spacing={4}>
        <Box
          bg="gold.500"
          p={3}
          borderRadius="lg"
          color="navy.900"
          fontSize="xl"
        >
          <Icon as={icon} />
        </Box>
        <Heading fontSize="lg" color="gold.300" fontFamily="heading">
          {title}
        </Heading>
        <Text color="whiteAlpha.800" fontSize="sm" lineHeight="tall">
          {description}
        </Text>
      </VStack>
    </Box>
  );
}
