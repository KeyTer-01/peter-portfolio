import { Box, Text, VStack, HStack, Flex, Link, IconButton, Grid, Image } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";
import { Typewriter } from "react-simple-typewriter";
import myImage from "../assets/images/rImage.jpg";

const MotionBox = motion.create(Box);
const MotionText = motion.create(Text);
const MotionFlex = motion.create(Flex);

const HeroSection = () => {
  const roles = [
    "Frontend Engineer",
    "React & Next.js Specialist",
    "Mobile Engineer",
    "AI Integration Engineer",
  ];

  return (
    <Box
      id="home"
      minH="100vh"
      display="flex"
      alignItems="center"
      pl={{ base: 6, md: "100px" }}
      pr={{ base: 6, md: "60px" }}
      position="relative"
      overflow="hidden"
    >
      {/* Grid background */}
      <Box
        position="absolute"
        inset={0}
        opacity={0.025}
        backgroundImage="linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)"
        backgroundSize="60px 60px"
        pointerEvents="none"
      />

      {/* Large background number */}
      <Box
        position="absolute"
        right={{ base: "-20px", md: "5%" }}
        top="50%"
        transform="translateY(-50%)"
        fontFamily="'Fraunces', serif"
        fontSize={{ base: "200px", md: "340px" }}
        fontWeight="300"
        color="transparent"
        WebkitTextStroke="1px rgba(255,255,255,0.04)"
        lineHeight="1"
        pointerEvents="none"
        userSelect="none"
      >
        01
      </Box>

      <Grid
        templateColumns={{ base: "1fr", md: "1fr 1fr" }}
        gap={{ base: 12, md: 16 }}
        w="full"
        alignItems="center"
        zIndex={1}
      >
        {/* Left: text content */}
        <VStack align="flex-start" spacing={0}>
          <MotionText
            fontFamily="'DM Mono', monospace"
            fontSize="12px"
            color="#C8FF00"
            letterSpacing="0.2em"
            textTransform="uppercase"
            mb={6}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Available for opportunities
          </MotionText>

          <MotionBox
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            mb={2}
          >
            <Text
              fontFamily="'Fraunces', serif"
              fontSize={{ base: "52px", md: "80px", lg: "96px" }}
              fontWeight="300"
              lineHeight="0.95"
              color="white"
              letterSpacing="-0.02em"
            >
              Peter
            </Text>
            <Text
              fontFamily="'Fraunces', serif"
              fontSize={{ base: "52px", md: "80px", lg: "96px" }}
              fontWeight="300"
              lineHeight="0.95"
              color="white"
              letterSpacing="-0.02em"
              fontStyle="italic"
            >
              Babalola.
            </Text>
          </MotionBox>

          <MotionBox
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            mt={6}
            mb={8}
          >
            <Text
              fontFamily="'DM Mono', monospace"
              fontSize={{ base: "14px", md: "16px" }}
              color="#8A9BAD"
              letterSpacing="0.01em"
            >
              <Typewriter
                words={roles}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={55}
                deleteSpeed={35}
                delaySpeed={2000}
              />
            </Text>
          </MotionBox>

          <MotionBox
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            mb={10}
          >
            <Text
              fontSize={{ base: "15px", md: "17px" }}
              color="#666"
              lineHeight="1.7"
              maxW="500px"
              fontWeight="300"
            >
              4+ years building high-performance web and mobile applications.
              Currently deepening expertise in AI engineering and backend systems.
            </Text>
          </MotionBox>

          <MotionFlex
            gap={3}
            align="center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
          >
            <Link href="https://github.com/KeyTer-01" isExternal>
              <IconButton
                aria-label="GitHub"
                icon={<Github size={17} />}
                variant="ghost"
                color="#555"
                _hover={{ color: "#C8FF00", bg: "transparent" }}
                size="sm"
              />
            </Link>
            <Link href="https://www.linkedin.com/in/babalola-peter/" isExternal>
              <IconButton
                aria-label="LinkedIn"
                icon={<Linkedin size={17} />}
                variant="ghost"
                color="#555"
                _hover={{ color: "#C8FF00", bg: "transparent" }}
                size="sm"
              />
            </Link>
            <Link href="mailto:peterbabalola44@gmail.com">
              <IconButton
                aria-label="Email"
                icon={<Mail size={17} />}
                variant="ghost"
                color="#555"
                _hover={{ color: "#C8FF00", bg: "transparent" }}
                size="sm"
              />
            </Link>

            <Box w="1px" h="20px" bg="#2A2A2A" mx={1} />

            <Box
              as="button"
              fontFamily="'DM Mono', monospace"
              fontSize="11px"
              color="#888"
              letterSpacing="0.12em"
              border="1px solid #2A2A2A"
              borderRadius="4px"
              px={4}
              py={2}
              _hover={{ borderColor: "#C8FF00", color: "#C8FF00" }}
              transition="all 0.2s"
              onClick={() => window.open("https://drive.google.com/file/d/1rrOMwxqvwaIMA6hzG0V9dkthnQq3LDMI/view?usp=drive_link", "_blank")}
            >
              VIEW RESUME
            </Box>
          </MotionFlex>
        </VStack>

        {/* Right: photo */}
        <MotionBox
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          display="flex"
          justifyContent={{ base: "center", md: "flex-start" }}
        >
          <Box
            position="relative"
            w={{ base: "220px", sm: "240px", md: "260px" }}
            flexShrink={0}
          >
            <Image
              src={myImage}
              alt="Peter Babalola"
              w="full"
              h={{ base: "260px", md: "300px" }}
              objectFit="cover"
              objectPosition="center top"
              filter="grayscale(30%) contrast(1.1)"
              display="block"
            />
            {/* Corner accent */}
            <Box
              position="absolute"
              bottom="-8px"
              right="-8px"
              w="full"
              h="full"
              border="1px solid"
              borderColor="#C8FF00"
              opacity={0.2}
              pointerEvents="none"
            />
            <Box
              position="absolute"
              top={2}
              right={2}
              fontFamily="'DM Mono', monospace"
              fontSize="9px"
              color="#C8FF00"
              bg="#080808"
              px={2}
              py={1}
              letterSpacing="0.1em"
            >
              LAGOS, NG
            </Box>
          </Box>
        </MotionBox>
      </Grid>

      {/* Scroll indicator */}
      <MotionBox
        position="absolute"
        bottom={8}
        left={{ base: 6, md: "100px" }}
        display="flex"
        alignItems="center"
        gap={2}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
      >
        <Text fontFamily="'DM Mono', monospace" fontSize="10px" color="#444" letterSpacing="0.15em">
          SCROLL
        </Text>
        <Box w="40px" h="1px" bg="#2A2A2A" />
        <MotionBox
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={12} color="#444" />
        </MotionBox>
      </MotionBox>
    </Box>
  );
};

export default HeroSection;