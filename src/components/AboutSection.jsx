import { Box, Text, VStack, HStack, Flex, Image, Grid, GridItem } from "@chakra-ui/react";
import { motion } from "framer-motion";
import myImage from "../assets/images/rImage.jpg";

const MotionBox = motion.create(Box);

const stat = (value, label) => (
  <Box>
    <Text fontFamily="'Fraunces', serif" fontSize="36px" fontWeight="300" color="white" lineHeight="1">
      {value}
    </Text>
    <Text fontFamily="'DM Mono', monospace" fontSize="10px" color="#555" letterSpacing="0.15em" mt={1}>
      {label}
    </Text>
  </Box>
);

const AboutSection = () => {
  const skills = [
    { category: "Frontend", items: ["React", "Next.js", "TypeScript", "React Native", "Chakra UI", "Framer Motion"] },
    { category: "Tooling", items: ["Redux", "Zustand", "Swagger", "Postman", "Git", "Figma", "Adobe XD"] },
    { category: "Learning", items: ["Node.js", "Python", "LangChain", "OpenAI API", "FastAPI", "PostgreSQL"] },
  ];

  return (
    <Box
      id="about"
      minH="100vh"
      display="flex"
      alignItems="center"
      pl={{ base: 6, md: "100px" }}
      pr={{ base: 6, md: "60px" }}
      py={20}
      position="relative"
    >
      {/* Section label */}
      <Box
        position="absolute"
        top={{ base: 8, md: 12 }}
        left={{ base: 6, md: "100px" }}
        display="flex"
        alignItems="center"
        gap={3}
      >
        <Text fontFamily="'DM Mono', monospace" fontSize="10px" color="#C8FF00" letterSpacing="0.2em">
          02
        </Text>
        <Box w="30px" h="1px" bg="#C8FF00" opacity={0.4} />
        <Text fontFamily="'DM Mono', monospace" fontSize="10px" color="#444" letterSpacing="0.2em">
          ABOUT
        </Text>
      </Box>

      <Grid
        templateColumns={{ base: "1fr", md: "1fr 1fr" }}
        gap={{ base: 12, md: 20 }}
        w="full"
        mt={{ base: 16, md: 0 }}
        alignItems="start"
      >
        {/* Left: text */}
        <MotionBox
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <Text
            fontFamily="'Fraunces', serif"
            fontSize={{ base: "32px", md: "44px" }}
            fontWeight="300"
            lineHeight="1.15"
            color="white"
            mb={6}
            letterSpacing="-0.01em"
          >
            Building interfaces that feel{" "}
            <Text as="span" fontStyle="italic" color="#8A9BAD">
              inevitable.
            </Text>
          </Text>

          <VStack align="flex-start" spacing={4}>
            <Text fontSize="15px" color="#777" lineHeight="1.8" fontWeight="300">
              I'm a frontend engineer with 4+ years crafting production-grade web and mobile applications
              for government platforms, fintech products, and health-tech marketplaces across Nigeria and beyond.
            </Text>
            <Text fontSize="15px" color="#777" lineHeight="1.8" fontWeight="300">
              My work sits at the intersection of engineering rigor and design sensibility. I care as much
              about component architecture and performance budgets as I do about the final pixel.
            </Text>
            <Text fontSize="15px" color="#777" lineHeight="1.8" fontWeight="300">
              I'm currently expanding into AI engineering (LLM integration, prompt systems, agent workflows)
              and backend development to become a more complete engineer.
            </Text>
          </VStack>

          {/* Stats */}
          <HStack spacing={10} mt={10} pt={8} borderTop="1px solid #1E1E1E">
            {stat("4+", "YEARS EXP.")}
            {stat("10+", "PROJECTS SHIPPED")}
            {stat("3", "COMPANIES")}
          </HStack>
        </MotionBox>

        {/* Right: photo + skills */}
        <MotionBox
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
        >
          {/* Photo */}
          <Box
            position="relative"
            mb={10}
            w={{ base: "220px", md: "260px" }}
          >
            <Image
              src={myImage}
              alt="Peter Babalola"
              w="full"
              h="300px"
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

          {/* Skills grid */}
          <VStack align="flex-start" spacing={5}>
            {skills.map((group) => (
              <Box key={group.category}>
                <Text
                  fontFamily="'DM Mono', monospace"
                  fontSize="10px"
                  color={group.category === "Learning" ? "#C8FF00" : "#555"}
                  letterSpacing="0.15em"
                  mb={2}
                >
                  {group.category === "Learning" ? "↗ CURRENTLY LEARNING" : group.category.toUpperCase()}
                </Text>
                <Flex gap={2} flexWrap="wrap">
                  {group.items.map((item) => (
                    <Box
                      key={item}
                      fontFamily="'DM Mono', monospace"
                      fontSize="11px"
                      color={group.category === "Learning" ? "#C8FF00" : "#888"}
                      border="1px solid"
                      borderColor={group.category === "Learning" ? "rgba(200,255,0,0.2)" : "#2A2A2A"}
                      borderRadius="3px"
                      px={2}
                      py={1}
                      letterSpacing="0.04em"
                    >
                      {item}
                    </Box>
                  ))}
                </Flex>
              </Box>
            ))}
          </VStack>
        </MotionBox>
      </Grid>
    </Box>
  );
};

export default AboutSection;