import {
  Box,
  Heading,
  Text,
  VStack,
  HStack,
  SimpleGrid,
  Link,
  Button,
  Input,
  Textarea,
  FormControl,
  FormLabel,
  useToast,
} from "@chakra-ui/react";
import { EmailIcon, PhoneIcon } from "@chakra-ui/icons";
import { FaFacebook, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";

const SOCIAL_LINKS = [
  { icon: <FaFacebook size={20} />, href: "https://facebook.com/zandelisa", label: "Facebook" },
  { icon: <FaInstagram size={20} />, href: "https://instagram.com/zandelisa", label: "Instagram" },
  { icon: <FaLinkedin size={20} />, href: "https://linkedin.com/company/zandelisa", label: "LinkedIn" },
  { icon: <FaWhatsapp size={20} />, href: "https://wa.me/27844446932", label: "WhatsApp" },
];

export default function Contact() {
  const toast = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const subject = form.subject.value || "Website Enquiry";
    const message = form.message.value;
    const mailto = `mailto:info@zandelisa.co.za?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\n\n${message}`)}`;
    // Track contact form submission as a Meta Pixel "Contact" event
    if (window.fbq) window.fbq('track', 'Contact');
    window.location.href = mailto;
    toast({
      title: "Opening your email client...",
      status: "success",
      duration: 3000,
      isClosable: true,
    });
  };

  return (
    <Box id="contact" py={{ base: 16, md: 24 }} px={{ base: 4, md: 8 }} bg="navy.900">
      <VStack spacing={4} mb={12} textAlign="center">
        <Text
          bgGradient="linear(to-b, gold.200, gold.500, gold.600)"
          bgClip="text"
          fontWeight="bold"
          letterSpacing="widest"
          textTransform="uppercase"
          fontSize="sm"
        >
          Get in Touch
        </Text>
        <Heading fontFamily="heading" fontSize={{ base: "3xl", md: "4xl" }} color="white">
          Contact Us
        </Heading>
        <Text color="whiteAlpha.700" maxW="600px" fontSize="lg">
          Ready to begin your transformation journey? We'd love to hear from you.
        </Text>
      </VStack>

      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={12} maxW="1000px" mx="auto">
        {/* Contact Info */}
        <VStack align="start" spacing={8}>
          <VStack align="start" spacing={4}>
            <HStack spacing={3}>
              <Box color="gold.400" fontSize="xl"><EmailIcon /></Box>
              <VStack align="start" spacing={0}>
                <Text color="whiteAlpha.600" fontSize="xs" textTransform="uppercase" letterSpacing="wide">Email</Text>
                <Link href="mailto:info@zandelisa.co.za" color="gold.300" fontWeight="semibold">
                  info@zandelisa.co.za
                </Link>
              </VStack>
            </HStack>

            <HStack spacing={3}>
              <Box color="gold.400" fontSize="xl"><PhoneIcon /></Box>
              <VStack align="start" spacing={0}>
                <Text color="whiteAlpha.600" fontSize="xs" textTransform="uppercase" letterSpacing="wide">Phone</Text>
                <Link href="tel:+27844446932" color="gold.300" fontWeight="semibold">
                  084 444 6932
                </Link>
                <Link href="tel:+27798595149" color="gold.300" fontWeight="semibold">
                  079 859 5149
                </Link>
              </VStack>
            </HStack>

            <HStack spacing={3}>
              <Box color="gold.400">🌐</Box>
              <VStack align="start" spacing={0}>
                <Text color="whiteAlpha.600" fontSize="xs" textTransform="uppercase" letterSpacing="wide">Website</Text>
                <Link href="https://www.zandelisa.co.za" isExternal color="gold.300" fontWeight="semibold">
                  www.zandelisa.co.za
                </Link>
              </VStack>
            </HStack>

            <HStack spacing={3} align="start">
              <Box color="gold.400" mt="2px">📍</Box>
              <VStack align="start" spacing={0}>
                <Text color="whiteAlpha.600" fontSize="xs" textTransform="uppercase" letterSpacing="wide">Address</Text>
                <Link
                  href="https://maps.google.com/?q=33+Gerty+Street+Sophiatown+Johannesburg+2092"
                  isExternal
                  color="gold.300"
                  fontWeight="semibold"
                  _hover={{ color: "gold.200" }}
                >
                  33 Gerty Street
                </Link>
                <Text color="gold.300" fontWeight="semibold">Sophiatown, Johannesburg</Text>
                <Text color="whiteAlpha.500" fontSize="xs">2092</Text>
              </VStack>
            </HStack>
          </VStack>

          <Box>
            <Text bgGradient="linear(to-b, gold.200, gold.500, gold.600)" bgClip="text" fontWeight="bold" mb={4} textTransform="uppercase" fontSize="sm">
              Follow Us
            </Text>
            <HStack spacing={4}>
              {SOCIAL_LINKS.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  isExternal
                  aria-label={s.label}
                  bg="navy.700"
                  border="1px solid"
                  borderColor="gold.600"
                  p={3}
                  borderRadius="lg"
                  color="gold.400"
                  _hover={{ bg: "gold.500", color: "navy.900", borderColor: "gold.500" }}
                  transition="all 0.2s"
                  display="flex"
                  alignItems="center"
                >
                  {s.icon}
                </Link>
              ))}
            </HStack>
          </Box>
        </VStack>

        {/* Contact Form */}
        <Box
          as="form"
          onSubmit={handleSubmit}
          bg="navy.800"
          border="1px solid"
          borderColor="gold.700"
          borderRadius="2xl"
          p={6}
        >
          <VStack spacing={4}>
            <FormControl isRequired>
              <FormLabel bgGradient="linear(to-b, gold.200, gold.500, gold.600)" bgClip="text" fontSize="sm">Your Name</FormLabel>
              <Input
                name="name"
                placeholder="Enter your name"
                bg="navy.700"
                border="1px solid"
                borderColor="gold.700"
                color="white"
                _placeholder={{ color: "whiteAlpha.400" }}
                _focus={{ borderColor: "gold.400", boxShadow: "none" }}
              />
            </FormControl>
            <FormControl>
              <FormLabel bgGradient="linear(to-b, gold.200, gold.500, gold.600)" bgClip="text" fontSize="sm">Subject</FormLabel>
              <Input
                name="subject"
                placeholder="What can we help you with?"
                bg="navy.700"
                border="1px solid"
                borderColor="gold.700"
                color="white"
                _placeholder={{ color: "whiteAlpha.400" }}
                _focus={{ borderColor: "gold.400", boxShadow: "none" }}
              />
            </FormControl>
            <FormControl isRequired>
              <FormLabel bgGradient="linear(to-b, gold.200, gold.500, gold.600)" bgClip="text" fontSize="sm">Message</FormLabel>
              <Textarea
                name="message"
                placeholder="Tell us about your goals..."
                rows={5}
                bg="navy.700"
                border="1px solid"
                borderColor="gold.700"
                color="white"
                _placeholder={{ color: "whiteAlpha.400" }}
                _focus={{ borderColor: "gold.400", boxShadow: "none" }}
              />
            </FormControl>
            <Button type="submit" variant="gold" w="full" size="lg">
              Send Message
            </Button>
          </VStack>
        </Box>
      </SimpleGrid>
    </Box>
  );
}
