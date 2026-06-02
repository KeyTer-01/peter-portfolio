import { Box, Text, VStack, HStack, Flex, Link, Grid } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, ArrowUpRight } from "lucide-react";

const MotionBox = motion.create(Box);

const ContactSection = () => {
  const links = [
    { label: "GITHUB", href: "https://github.com/KeyTer-01", icon: <Github size={14} /> },
    { label: "LINKEDIN", href: "https://www.linkedin.com/in/babalola-peter/", icon: <Linkedin size={14} /> },
    { label: "EMAIL", href: "mailto:peterbabalola44@gmail.com", icon: <Mail size={14} /> },
  ];

  return (
    <Box
      id="contact"
      pl={{ base: 6, md: "100px" }}
      pr={{ base: 6, md: "60px" }}
      py={24}
      position="relative"
      minH="70vh"
      display="flex"
      alignItems="center"
    >
      {/* Big background text */}
      <Box
        position="absolute"
        bottom={-4}
        left={{ base: 0, md: "80px" }}
        fontFamily="'Fraunces', serif"
        fontSize={{ base: "80px", md: "160px" }}
        fontWeight="300"
        color="transparent"
        WebkitTextStroke="1px rgba(255,255,255,0.03)"
        lineHeight="1"
        pointerEvents="none"
        userSelect="none"
        letterSpacing="-0.04em"
      >
        contact
      </Box>

      <Box w="full" position="relative" zIndex={1}>
        {/* Section label */}
        <Flex alignItems="center" gap={3} mb={16}>
          <Text fontFamily="'DM Mono', monospace" fontSize="10px" color="#C8FF00" letterSpacing="0.2em">
            06
          </Text>
          <Box w="30px" h="1px" bg="#C8FF00" opacity={0.4} />
          <Text fontFamily="'DM Mono', monospace" fontSize="10px" color="#444" letterSpacing="0.2em">
            CONTACT
          </Text>
        </Flex>

        <Grid
          templateColumns={{ base: "1fr", md: "1fr 1fr" }}
          gap={{ base: 12, md: 20 }}
          alignItems="end"
          as="div"
        >
          <MotionBox
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <Text
              fontFamily="'Fraunces', serif"
              fontSize={{ base: "36px", md: "56px" }}
              fontWeight="300"
              lineHeight="1.1"
              color="white"
              letterSpacing="-0.02em"
              mb={6}
            >
              Let's build
              <br />
              something{" "}
              <Text as="span" fontStyle="italic" color="#8A9BAD">
                great.
              </Text>
            </Text>

            <Text fontSize="15px" color="#666" lineHeight="1.8" fontWeight="300" maxW="380px" mb={10}>
              Open to senior frontend roles, full-stack projects, and AI-powered product collaborations.
              Remote-first. Based in Lagos.
            </Text>

            <Link href="mailto:peterbabalola44@gmail.com">
              <Flex
                align="center"
                gap={3}
                display="inline-flex"
                border="1px solid #2A2A2A"
                borderRadius="4px"
                px={6}
                py={4}
                _hover={{ borderColor: "#C8FF00", "& .arrow": { color: "#C8FF00" } }}
                transition="all 0.2s"
                role="group"
              >
                <Text fontFamily="'DM Mono', monospace" fontSize="12px" color="white" letterSpacing="0.12em">
                  SAY HELLO
                </Text>
                <Box className="arrow" color="#444" transition="color 0.2s">
                  <ArrowUpRight size={16} />
                </Box>
              </Flex>
            </Link>
          </MotionBox>

          <MotionBox
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
          >
            <VStack align="flex-start" spacing={0}>
              {/* Contact details */}
              <Box borderTop="1px solid #1A1A1A" py={5} w="full">
                <Text fontFamily="'DM Mono', monospace" fontSize="9px" color="#444" letterSpacing="0.15em" mb={2}>
                  EMAIL
                </Text>
                <Link
                  href="mailto:peterbabalola44@gmail.com"
                  fontSize="14px"
                  color="#888"
                  _hover={{ color: "white" }}
                  transition="color 0.2s"
                >
                  peterbabalola44@gmail.com
                </Link>
              </Box>

              <Box borderTop="1px solid #1A1A1A" py={5} w="full">
                <Text fontFamily="'DM Mono', monospace" fontSize="9px" color="#444" letterSpacing="0.15em" mb={2}>
                  PHONE
                </Text>
                <Link
                  href="tel:+2349077698077"
                  fontSize="14px"
                  color="#888"
                  _hover={{ color: "white" }}
                  transition="color 0.2s"
                >
                  +234 907 769 8077
                </Link>
              </Box>

              <Box borderTop="1px solid #1A1A1A" py={5} w="full">
                <Text fontFamily="'DM Mono', monospace" fontSize="9px" color="#444" letterSpacing="0.15em" mb={2}>
                  LOCATION
                </Text>
                <Text fontSize="14px" color="#888">Lagos, Nigeria · Remote-friendly</Text>
              </Box>

              {/* Social links */}
              <Box borderTop="1px solid #1A1A1A" pt={6} w="full">
                <Flex gap={4}>
                  {links.map((l) => (
                    <Link
                      key={l.label}
                      href={l.href}
                      isExternal
                      display="flex"
                      alignItems="center"
                      gap={2}
                      fontFamily="'DM Mono', monospace"
                      fontSize="10px"
                      color="#444"
                      letterSpacing="0.1em"
                      _hover={{ color: "#C8FF00" }}
                      transition="color 0.2s"
                    >
                      {l.icon}
                      {l.label}
                    </Link>
                  ))}
                </Flex>
              </Box>
            </VStack>
          </MotionBox>
        </Grid>
      </Box>
    </Box>
  );
};

// Grid needs to be imported


export default ContactSection;