import {
  Box,
  Flex,
  HStack,
  Link,
  Button,
  useDisclosure,
  IconButton,
  VStack,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  Image,
  Text,
} from "@chakra-ui/react";
import { HamburgerIcon } from "@chakra-ui/icons";
import { Link as ScrollLink } from "react-scroll";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

const NAV_LINKS = [
  { label: "Home", to: "hero" },
  { label: "Services", to: "services" },
  { label: "Promotions", to: "promos" },
  { label: "Our Team", to: "team" },
  { label: "Contact", to: "contact" },
];

const SOCIAL = [
  { icon: <FaFacebook />, href: "https://facebook.com/zandelisa", label: "Facebook" },
  { icon: <FaInstagram />, href: "https://instagram.com/zandelisa", label: "Instagram" },
  { icon: <FaLinkedin />, href: "https://linkedin.com/company/zandelisa", label: "LinkedIn" },
];

export default function Navbar() {
  const { isOpen, onOpen, onClose } = useDisclosure();

  const NavItem = ({ label, to, onClick }) => (
    <ScrollLink
      to={to}
      spy
      smooth
      offset={-80}
      duration={500}
      onClick={onClick}
      style={{ cursor: "pointer" }}
    >
      <Text
        color="gold.300"
        fontWeight="semibold"
        fontSize="sm"
        letterSpacing="wide"
        textTransform="uppercase"
        _hover={{ color: "gold.500" }}
        transition="color 0.2s"
      >
        {label}
      </Text>
    </ScrollLink>
  );

  return (
    <Box
      position="fixed"
      top={0}
      left={0}
      right={0}
      zIndex={100}
      bg="navy.900"
      borderBottom="1px solid"
      borderColor="gold.600"
      px={{ base: 4, md: 8 }}
      py={3}
    >
      <Flex align="center" justify="space-between" maxW="1200px" mx="auto">
        {/* Logo */}
        <Box>
          <Text
            fontFamily="heading"
            fontSize={{ base: "xl", md: "2xl" }}
            fontWeight="bold"
            color="gold.400"
            letterSpacing="wider"
          >
            Zandelisa
          </Text>
          <Text fontSize="9px" color="gold.600" letterSpacing="widest" textTransform="uppercase">
            Consulting · Coaching · Training
          </Text>
        </Box>

        {/* Desktop nav */}
        <HStack spacing={6} display={{ base: "none", md: "flex" }}>
          {NAV_LINKS.map((l) => (
            <NavItem key={l.to} {...l} />
          ))}
        </HStack>

        {/* Social icons - desktop */}
        <HStack spacing={3} display={{ base: "none", md: "flex" }}>
          {SOCIAL.map((s) => (
            <Link key={s.label} href={s.href} isExternal aria-label={s.label} color="gold.400" fontSize="lg" _hover={{ color: "gold.300" }}>
              {s.icon}
            </Link>
          ))}
        </HStack>

        {/* Mobile hamburger */}
        <IconButton
          display={{ base: "flex", md: "none" }}
          icon={<HamburgerIcon />}
          variant="ghost"
          color="gold.400"
          onClick={onOpen}
          aria-label="Open menu"
        />
      </Flex>

      {/* Mobile Drawer */}
      <Drawer isOpen={isOpen} placement="right" onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent bg="navy.800">
          <DrawerCloseButton color="gold.400" />
          <DrawerHeader color="gold.400" fontFamily="heading">Menu</DrawerHeader>
          <DrawerBody>
            <VStack align="start" spacing={6} mt={4}>
              {NAV_LINKS.map((l) => (
                <NavItem key={l.to} {...l} onClick={onClose} />
              ))}
              <HStack spacing={4} pt={4}>
                {SOCIAL.map((s) => (
                  <Link key={s.label} href={s.href} isExternal color="gold.400" fontSize="xl">
                    {s.icon}
                  </Link>
                ))}
              </HStack>
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
}
