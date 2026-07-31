import {
  Box,
  Flex,
  Text,
  HStack,
  Link,
  Divider,
  VStack,
} from "@chakra-ui/react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { Link as ScrollLink } from "react-scroll";

export default function Footer() {
  return (
    <Box bg="navy.900" borderTop="1px solid" borderColor="gold.700" px={{ base: 4, md: 8 }} py={10}>
      <VStack spacing={6} maxW="1200px" mx="auto">
        {/* Brand */}
        <VStack spacing={1} textAlign="center">
          <Text
            fontFamily="heading"
            fontSize="2xl"
            bgGradient="linear(to-b, gold.200, gold.500, gold.600)"
            bgClip="text"
            letterSpacing="wider"
          >
            Zandelisa
          </Text>
          <Text fontSize="xs" bgGradient="linear(to-b, gold.400, gold.600)" bgClip="text" letterSpacing="widest" textTransform="uppercase">
            Consulting · Coaching · Training
          </Text>
        </VStack>

        {/* Nav links */}
        <HStack spacing={6} flexWrap="wrap" justify="center">
          {["hero", "services", "promos", "team", "contact"].map((to) => (
            <ScrollLink key={to} to={to} smooth duration={500} offset={-80} style={{ cursor: "pointer" }}>
              <Text
                color="whiteAlpha.600"
                fontSize="sm"
                textTransform="capitalize"
                _hover={{ color: "gold.400" }}
                transition="color 0.2s"
              >
                {to === "hero" ? "Home" : to === "promos" ? "Promotions" : to.charAt(0).toUpperCase() + to.slice(1)}
              </Text>
            </ScrollLink>
          ))}
        </HStack>

        {/* Social */}
        <HStack spacing={4}>
          {[
            { icon: <FaFacebook />, href: "https://facebook.com/zandelisa" },
            { icon: <FaInstagram />, href: "https://instagram.com/zandelisa" },
            { icon: <FaLinkedin />, href: "https://www.linkedin.com/in/nobuntu-sibisi-cert-director-harvard-business-school-b067b120?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
          ].map(({ icon, href }) => (
            <Link
              key={href}
              href={href}
              isExternal
              color="gold.500"
              fontSize="xl"
              _hover={{ color: "gold.300" }}
            >
              {icon}
            </Link>
          ))}
        </HStack>

        <Divider borderColor="gold.800" />

        <Flex
          direction={{ base: "column", md: "row" }}
          justify="space-between"
          align="center"
          w="full"
          gap={2}
        >
          <Text color="whiteAlpha.400" fontSize="xs">
            © {new Date().getFullYear()} Zandelisa Pty Ltd. All rights reserved.
          </Text>
          <HStack spacing={4}>
            <Link href="mailto:info@zandelisa.co.za" color="whiteAlpha.400" fontSize="xs" _hover={{ color: "gold.400" }}>
              info@zandelisa.co.za
            </Link>
            <Text color="whiteAlpha.400" fontSize="xs">|</Text>
            <Link href="https://www.zandelisa.co.za" isExternal color="whiteAlpha.400" fontSize="xs" _hover={{ color: "gold.400" }}>
              www.zandelisa.co.za
            </Link>
          </HStack>
        </Flex>
      </VStack>
    </Box>
  );
}
