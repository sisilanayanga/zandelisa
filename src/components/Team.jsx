import { useState } from "react";
import {
  Box,
  Heading,
  Text,
  HStack,
  VStack,
  Collapse,
  IconButton,
} from "@chakra-ui/react";
import { ChevronDownIcon, ChevronUpIcon } from "@chakra-ui/icons";

import maiyo from "../assets/team/maiyo-febi.jpeg";
import drMarion from "../assets/team/dr-marion-borcherds.jpeg";
import nomonde from "../assets/team/nomonde-mokoena.jpeg";
import setlogane from "../assets/team/setlogane-manchidi.jpeg";
import nobuntu from "../assets/team/nobuntu-sibisi.jpeg";

const team = [
  {
    id: "nobuntu-sibisi",
    name: "Nobuntu Sibisi",
    role: "Host",
    specialty: "Leadership & Personal Development Coach",
    photo: nobuntu,
    initials: "NS",
    bio: "Nobuntu Sibisi is a seasoned Leadership and Personal Development Coach with over a decade of experience helping individuals and organisations unlock their full potential. As the founder and host of Zandelisa, she brings a powerful blend of executive coaching, facilitation, and transformational leadership to every engagement. Nobuntu is passionate about creating safe, empowering spaces where people can release limiting beliefs, reconnect with their purpose, and step boldly into their next chapter.",
  },
  {
    id: "setlogane-manchidi",
    name: "Setlogane Manchidi",
    role: "Coach",
    specialty: "Managing Executive & Respected Social Impact Leader",
    photo: setlogane,
    initials: "SM",
    bio: "Setlogane Manchidi is a distinguished Managing Executive and Social Impact Leader with a career spanning corporate governance, community development, and strategic leadership. He brings deep expertise in organisational transformation and stakeholder engagement, helping leaders navigate complexity with clarity and purpose. Setlogane's work is grounded in a belief that sustainable impact begins with conscious, values-driven leadership.",
  },
  {
    id: "maiyo-febi",
    name: "Maiyo Febi",
    role: "Coach",
    specialty: "Executive Coach & Master Facilitator",
    photo: maiyo,
    initials: "MF",
    bio: "Maiyo Febi is a highly sought-after Executive Coach and Master Facilitator known for his dynamic, results-oriented approach to leadership development. With experience across multiple industries and continents, Maiyo specialises in helping senior leaders and high-potential professionals sharpen their strategic thinking, emotional intelligence, and executive presence. His sessions are known for being both challenging and deeply transformative.",
  },
  {
    id: "dr-marion-borcherds",
    name: "Dr Marion Borcherds",
    role: "Expert",
    specialty: "Mental Health & Wellness",
    photo: drMarion,
    initials: "MB",
    bio: "Dr Marion Borcherds is a respected Mental Health and Wellness practitioner who integrates clinical expertise with a holistic, human-centred approach to wellbeing. She works with individuals navigating stress, burnout, anxiety, and life transitions — helping them build resilience and develop sustainable mental wellness practices. Dr Borcherds brings both scientific rigour and compassionate insight to the Zandelisa retreat experience.",
  },
  {
    id: "nomonde-mokoena",
    name: "Nomonde Mokoena",
    role: "Instructor",
    specialty: "Fitness & Wellness",
    photo: nomonde,
    initials: "NM",
    bio: "Nomonde Mokoena is a passionate Fitness and Wellness Instructor who believes that physical vitality and mental wellbeing are inseparable. She designs and leads energising movement sessions that are accessible to all fitness levels, weaving mindfulness and breathwork into her practice. At Zandelisa retreats, Nomonde creates the physical foundation that allows participants to show up fully — energised, grounded, and ready to transform.",
  },
];

export default function Team() {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));
  const activeMember = team.find((m) => m.id === openId);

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
          Five experienced transformation coaches committed to your growth and wellbeing.
        </Text>
      </VStack>

      {/* Single scrollable row */}
      <Box
        overflowX={{ base: "auto", "2xl": "visible" }}
        pb={{ base: 4, md: 0 }}
        sx={{
          "&::-webkit-scrollbar": { height: "4px" },
          "&::-webkit-scrollbar-track": { bg: "navy.700" },
          "&::-webkit-scrollbar-thumb": { bg: "gold.600", borderRadius: "full" },
          scrollSnapType: "x mandatory",
        }}
      >
        <HStack
          spacing={5}
          align="stretch"
          minW={{ base: `${team.length * 260}px`, lg: "unset" }}
          w={{ lg: "full" }}
          maxW="1600px"
          mx="auto"
        >
          {team.map((member) => (
            <TeamCard
              key={member.id}
              {...member}
              isOpen={openId === member.id}
              onClick={() => toggle(member.id)}
            />
          ))}
        </HStack>
      </Box>

      {/* Bio accordion panel — shown below the row, one at a time */}
      <Collapse in={!!openId} animateOpacity>
        {activeMember && (
          <Box
            maxW="1600px"
            mx="auto"
            mt={6}
            bg="navy.700"
            border="1px solid"
            borderColor="gold.500"
            borderRadius="2xl"
            overflow="hidden"
            boxShadow="0 8px 32px rgba(201,168,76,0.12)"
          >
            {/* Coloured header bar */}
            <Box
              bgGradient="linear(to-r, navy.600, navy.700)"
              borderBottom="1px solid"
              borderColor="gold.600"
              px={{ base: 5, md: 8 }}
              py={4}
            >
              <HStack justify="space-between" align="center">
                <VStack align="start" spacing={0}>
                  <Heading
                    fontFamily="heading"
                    fontSize={{ base: "lg", md: "xl" }}
                    bgGradient="linear(to-b, gold.200, gold.500, gold.600)"
                    bgClip="text"
                  >
                    {activeMember.name}
                  </Heading>
                  <Text color="whiteAlpha.600" fontSize="xs" textTransform="uppercase" letterSpacing="wide">
                    {activeMember.role} · {activeMember.specialty}
                  </Text>
                </VStack>
                <IconButton
                  icon={<ChevronUpIcon />}
                  variant="ghost"
                  color="gold.400"
                  size="sm"
                  aria-label="Close bio"
                  onClick={() => setOpenId(null)}
                  _hover={{ bg: "navy.600" }}
                />
              </HStack>
            </Box>

            {/* Bio text */}
            <Box px={{ base: 5, md: 8 }} py={6}>
              <Text color="whiteAlpha.800" fontSize={{ base: "sm", md: "md" }} lineHeight="tall">
                {activeMember.bio}
              </Text>
            </Box>
          </Box>
        )}
      </Collapse>
    </Box>
  );
}

function TeamCard({ name, role, specialty, photo, initials, isOpen, onClick }) {
  return (
    <Box
      flex={{ base: "0 0 240px", lg: "1 1 0" }}
      minW={{ base: "240px", lg: "unset" }}
      borderRadius="2xl"
      overflow="hidden"
      border="1px solid"
      borderColor={isOpen ? "gold.400" : "gold.700"}
      bg="navy.700"
      transition="all 0.3s"
      scrollSnapAlign="start"
      cursor="pointer"
      onClick={onClick}
      boxShadow={isOpen ? "0 0 0 2px var(--chakra-colors-gold-400), 0 12px 40px rgba(201,168,76,0.25)" : "none"}
      _hover={{
        transform: "translateY(-6px)",
        borderColor: "gold.400",
        boxShadow: "0 12px 40px rgba(201,168,76,0.2)",
      }}
    >
      {/* Photo area */}
      <Box position="relative" w="full" h={{ base: "280px", md: "300px", xl: "320px" }}>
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
              bgGradient="linear(to-b, gold.200, gold.500, gold.600)"
              bgClip="text"
              fontFamily="heading"
              opacity={0.7}
            >
              {initials}
            </Text>
          </Box>
        )}

        {/* Role badge */}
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

        {/* Gradient fade into card body */}
        <Box
          position="absolute"
          bottom={0}
          left={0}
          right={0}
          h="45%"
          bgGradient="linear(to-t, navy.700, transparent)"
        />
      </Box>

      {/* Text area */}
      <Box px={4} py={4} bg="navy.700">
        <Heading
          fontSize="md"
          bgGradient="linear(to-b, gold.200, gold.500, gold.600)"
          bgClip="text"
          fontFamily="heading"
          mb={1}
          noOfLines={1}
        >
          {name}
        </Heading>
        <Text color="whiteAlpha.700" fontSize="xs" lineHeight="tall" noOfLines={2}>
          {specialty}
        </Text>

        {/* Tap hint */}
        <HStack mt={3} spacing={1} color="gold.600" fontSize="xs">
          <Text>{isOpen ? "Close bio" : "Read bio"}</Text>
          {isOpen ? <ChevronUpIcon /> : <ChevronDownIcon />}
        </HStack>
      </Box>
    </Box>
  );
}


