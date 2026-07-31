import { useEffect, useState } from "react";
import {
  Box,
  Heading,
  Text,
  SimpleGrid,
  VStack,
  HStack,
  Badge,
  Button,
  Divider,
  List,
  ListItem,
  ListIcon,
  Spinner,
  Center,
} from "@chakra-ui/react";
import { CheckCircleIcon } from "@chakra-ui/icons";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "../firebase/config";

// Fallback static data shown when Firestore is not yet configured
const FALLBACK_PROMOS = [
  {
    id: "retreat-aug2026",
    title: "Overcoming Self-Limitations Retreat",
    subtitle: "Release Limiting Beliefs. Reclaim Your Power. Redesign Your Future.",
    dates: "8 – 9 August 2026",
    venue: "The Venue Country Lodge and Spa, R512 Pelindaba Rd, Hartbeespoort, Broederstroom, 0216",
    earlyBirdPrice: "R5 950",
    standardPrice: "R6 550",
    earlyBirdDeadline: "5 July 2026",
    depositDeadline: "15 July 2026",
    depositPercent: 50,
    includes: [
      "Transformational Workshop",
      "2 Nights Accommodation (PPS)",
      "Meals",
      "Access to 4 Expert Coaches",
      "Spa treatment: Massage",
      "1 Coaching Session post Retreat",
      "1 Follow-Up Workshop Post Retreat",
      "Exclusive Goodie Bag",
      "Fun, Laughter and Networking",
    ],
    excludes: "Excludes transportation and drinks",
    active: true,
  },
];

export default function Promos() {
  const [promos, setPromos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPromos = async () => {
      try {
        if (!db) throw new Error("Firebase not configured");
        const q = query(collection(db, "promos"), orderBy("order", "asc"));
        const snapshot = await getDocs(q);
        if (snapshot.empty) {
          setPromos(FALLBACK_PROMOS);
        } else {
          setPromos(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
        }
      } catch {
        // Firestore not yet configured – use fallback
        setPromos(FALLBACK_PROMOS);
      } finally {
        setLoading(false);
      }
    };
    fetchPromos();
  }, []);

  const active = promos.filter((p) => p.active);

  return (
    <Box id="promos" py={{ base: 16, md: 24 }} px={{ base: 4, md: 8 }} bg="navy.900">
      <VStack spacing={4} mb={12} textAlign="center">
        <Text
          bgGradient="linear(to-b, gold.200, gold.500, gold.600)"
          bgClip="text"
          fontWeight="bold"
          letterSpacing="widest"
          textTransform="uppercase"
          fontSize="sm"
        >
          Special Offers
        </Text>
        <Heading fontFamily="heading" fontSize={{ base: "3xl", md: "4xl" }} color="white">
          Current Promotions
        </Heading>
        <Text color="whiteAlpha.700" maxW="600px" fontSize="lg">
          Limited spaces available — secure your spot today.
        </Text>
      </VStack>

      {loading ? (
        <Center py={16}>
          <Spinner color="gold.400" size="xl" />
        </Center>
      ) : active.length === 0 ? (
        <Center py={16}>
          <Text color="whiteAlpha.600">No active promotions at the moment. Check back soon!</Text>
        </Center>
      ) : (
        <SimpleGrid columns={{ base: 1, lg: active.length > 1 ? 2 : 1 }} spacing={8} maxW="1200px" mx="auto">
          {active.map((promo) => (
            <PromoCard key={promo.id} promo={promo} />
          ))}
        </SimpleGrid>
      )}
    </Box>
  );
}

function PromoCard({ promo }) {
  return (
    <Box
      bg="navy.700"
      border="2px solid"
      borderColor="gold.500"
      borderRadius="2xl"
      overflow="hidden"
      boxShadow="0 0 40px rgba(201,168,76,0.1)"
      maxW={{ lg: "700px" }}
      mx="auto"
      w="full"
    >
      {/* Header */}
      <Box bg="gold.500" px={6} py={4} textAlign="center">
        <Heading fontFamily="heading" fontSize="xl" color="navy.900">
          {promo.title}
        </Heading>
        <Text fontSize="sm" color="navy.700" mt={1}>
          {promo.subtitle}
        </Text>
      </Box>

      <Box px={{ base: 5, md: 8 }} py={6}>
        {/* Date & Venue */}
        <VStack align="start" spacing={1} mb={5}>
          <HStack>
            <Badge bg="gold.500" color="navy.900" px={3} py={1} borderRadius="full" fontWeight="bold">
              {promo.dates}
            </Badge>
          </HStack>
          <Text color="whiteAlpha.700" fontSize="sm">
            📍 {promo.venue}
          </Text>
        </VStack>

        <Divider borderColor="gold.700" mb={5} />

        {/* Pricing */}
        <SimpleGrid columns={2} spacing={4} mb={5}>
          <Box bg="navy.800" border="1px solid" borderColor="gold.600" borderRadius="xl" p={4} textAlign="center">
            <Text bgGradient="linear(to-b, gold.200, gold.500, gold.600)" bgClip="text" fontWeight="bold" fontSize="xs" textTransform="uppercase" letterSpacing="wide" mb={1}>
              Early Bird
            </Text>
            <Text color="white" fontSize="2xl" fontWeight="bold">{promo.earlyBirdPrice}</Text>
            <Text color="whiteAlpha.600" fontSize="xs">Deadline: {promo.earlyBirdDeadline}</Text>
            <Text color="whiteAlpha.500" fontSize="xs">+R500 private room</Text>
          </Box>
          <Box bg="navy.800" border="1px solid" borderColor="gold.600" borderRadius="xl" p={4} textAlign="center">
            <Text bgGradient="linear(to-b, gold.200, gold.500, gold.600)" bgClip="text" fontWeight="bold" fontSize="xs" textTransform="uppercase" letterSpacing="wide" mb={1}>
              Standard
            </Text>
            <Text color="white" fontSize="2xl" fontWeight="bold">{promo.standardPrice}</Text>
            <Text color="whiteAlpha.600" fontSize="xs">Deadline: {promo.depositDeadline}</Text>
            <Text color="whiteAlpha.500" fontSize="xs">+R500 private room</Text>
          </Box>
        </SimpleGrid>

        <Text color="gold.400" fontSize="sm" textAlign="center" mb={5}>
          🔒 {promo.depositPercent}% deposit required (non-refundable)
        </Text>

        <Divider borderColor="gold.700" mb={5} />

        {/* Includes */}
        <Text bgGradient="linear(to-b, gold.200, gold.500, gold.600)" bgClip="text" fontWeight="bold" mb={3} textTransform="uppercase" fontSize="sm">
          Your Experience Includes:
        </Text>
        <List spacing={2} mb={4}>
          {promo.includes?.map((item) => (
            <ListItem key={item} color="whiteAlpha.800" fontSize="sm">
              <ListIcon as={CheckCircleIcon} color="gold.400" />
              {item}
            </ListItem>
          ))}
        </List>
        <Text color="whiteAlpha.500" fontSize="xs" mb={5}>
          * {promo.excludes}
        </Text>

        <Button
          variant="gold"
          w="full"
          size="lg"
          as="a"
          href="mailto:info@zandelisa.co.za?subject=Retreat Booking Enquiry"
          onClick={() => window.fbq && window.fbq('track', 'Lead', { content_name: promo.title })}
        >
          Reserve My Spot
        </Button>
      </Box>
    </Box>
  );
}
