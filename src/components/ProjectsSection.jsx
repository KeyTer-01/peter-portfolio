import { Box, Text, VStack, HStack, Flex, Grid, SimpleGrid, Link } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";

const MotionBox = motion.create(Box);

const ProjectsSection = () => {
  const featured = [
    {
      index: "01",
      title: "Project Title",
      tag: "Fintech · Web App",
      description:
        "Replace this with a real project. Describe what problem it solved, who uses it, and what your specific engineering contribution was. Aim for outcome-driven language.",
      role: "Lead Frontend Engineer",
      impact: "X,XXX+ users",
      technologies: ["React", "TypeScript", "Next.js", "Chakra UI"],
      github: "https://github.com",
      live: "https://example.com",
    },
    {
      index: "02",
      title: "Project Title",
      tag: "Government · Platform",
      description:
        "Replace with a real project. What was the scale? What were the technical challenges? What would have gone wrong without your contribution?",
      role: "Frontend Engineer",
      impact: "Shipped to production",
      technologies: ["React", "Redux", "Material UI", "REST API"],
      github: "https://github.com",
      live: "https://example.com",
    },
  ];

  const others = [
    {
      title: "Project Name",
      description: "Short description of what this does and what you built.",
      technologies: ["React Native", "Expo"],
      github: "https://github.com",
    },
    {
      title: "Project Name",
      description: "Short description of what this does and what you built.",
      technologies: ["Next.js", "OpenAI API"],
      github: "https://github.com",
    },
    {
      title: "Project Name",
      description: "Short description of what this does and what you built.",
      technologies: ["Python", "FastAPI"],
      github: "https://github.com",
    },
  ];

  return (
    <Box
      id="projects"
      pl={{ base: 6, md: "100px" }}
      pr={{ base: 6, md: "60px" }}
      py={24}
      position="relative"
    >
      {/* Section label */}
      <Flex alignItems="center" gap={3} mb={16}>
        <Text fontFamily="'DM Mono', monospace" fontSize="10px" color="#C8FF00" letterSpacing="0.2em">
          05
        </Text>
        <Box w="30px" h="1px" bg="#C8FF00" opacity={0.4} />
        <Text fontFamily="'DM Mono', monospace" fontSize="10px" color="#444" letterSpacing="0.2em">
          PROJECTS
        </Text>
      </Flex>

      <Flex justify="space-between" align="flex-end" mb={14} flexWrap="wrap" gap={6}>
        <Text
          fontFamily="'Fraunces', serif"
          fontSize={{ base: "32px", md: "44px" }}
          fontWeight="300"
          lineHeight="1.1"
          color="white"
          letterSpacing="-0.01em"
        >
          Things I've{" "}
          <Text as="span" fontStyle="italic" color="#8A9BAD">built.</Text>
        </Text>
        <Link
          href="https://github.com/KeyTer-01"
          isExternal
          fontFamily="'DM Mono', monospace"
          fontSize="11px"
          color="#555"
          letterSpacing="0.1em"
          _hover={{ color: "#C8FF00" }}
          display="flex"
          alignItems="center"
          gap={1}
        >
          VIEW GITHUB <ArrowUpRight size={12} />
        </Link>
      </Flex>

      {/* Featured projects */}
      <VStack spacing={0} align="stretch" mb={16}>
        {featured.map((proj, i) => (
          <MotionBox
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            viewport={{ once: true }}
            borderTop="1px solid #1E1E1E"
            py={10}
            _last={{ borderBottom: "1px solid #1E1E1E" }}
            role="group"
          >
            <Grid templateColumns={{ base: "1fr", md: "80px 1fr auto" }} gap={{ base: 4, md: 10 }} alignItems="start">
              {/* Index */}
              <Text
                fontFamily="'DM Mono', monospace"
                fontSize="11px"
                color="#333"
                letterSpacing="0.1em"
                pt={1}
              >
                {proj.index}
              </Text>

              {/* Content */}
              <Box>
                <Flex align="center" gap={3} mb={2}>
                  <Text fontSize="20px" fontWeight="500" color="white">
                    {proj.title}
                  </Text>
                  <Box
                    fontFamily="'DM Mono', monospace"
                    fontSize="9px"
                    color="#555"
                    border="1px solid #2A2A2A"
                    borderRadius="2px"
                    px={2}
                    py="2px"
                    letterSpacing="0.1em"
                  >
                    {proj.tag}
                  </Box>
                </Flex>

                <Text fontSize="14px" color="#666" lineHeight="1.75" fontWeight="300" maxW="580px" mb={5}>
                  {proj.description}
                </Text>

                <Flex gap={6} mb={5} flexWrap="wrap">
                  <Box>
                    <Text fontFamily="'DM Mono', monospace" fontSize="9px" color="#444" letterSpacing="0.15em" mb={1}>
                      ROLE
                    </Text>
                    <Text fontSize="13px" color="#888">{proj.role}</Text>
                  </Box>
                  <Box>
                    <Text fontFamily="'DM Mono', monospace" fontSize="9px" color="#444" letterSpacing="0.15em" mb={1}>
                      IMPACT
                    </Text>
                    <Text fontSize="13px" color="#C8FF00">{proj.impact}</Text>
                  </Box>
                </Flex>

                <Flex gap={2} flexWrap="wrap">
                  {proj.technologies.map((t) => (
                    <Box
                      key={t}
                      fontFamily="'DM Mono', monospace"
                      fontSize="10px"
                      color="#555"
                      border="1px solid #1E1E1E"
                      borderRadius="3px"
                      px={2}
                      py="3px"
                      letterSpacing="0.06em"
                    >
                      {t}
                    </Box>
                  ))}
                </Flex>
              </Box>

              {/* Links */}
              <Flex gap={3} pt={1}>
                <Link href={proj.github} isExternal>
                  <Box
                    color="#444"
                    _hover={{ color: "white" }}
                    transition="color 0.2s"
                  >
                    <Github size={16} />
                  </Box>
                </Link>
                <Link href={proj.live} isExternal>
                  <Box
                    color="#444"
                    _hover={{ color: "#C8FF00" }}
                    transition="color 0.2s"
                  >
                    <ArrowUpRight size={16} />
                  </Box>
                </Link>
              </Flex>
            </Grid>
          </MotionBox>
        ))}
      </VStack>

      {/* Other projects */}
      <Box mb={6}>
        <Text
          fontFamily="'DM Mono', monospace"
          fontSize="10px"
          color="#444"
          letterSpacing="0.2em"
          mb={8}
        >
          OTHER WORK
        </Text>
        <SimpleGrid columns={{ base: 1, md: 3 }} gap={4}>
          {others.map((proj, i) => (
            <MotionBox
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              viewport={{ once: true }}
              border="1px solid #1A1A1A"
              p={5}
              bg="#0A0A0A"
              _hover={{ borderColor: "#2A2A2A" }}
              transition_all="border-color 0.2s"
            >
              <Flex justify="space-between" align="flex-start" mb={4}>
                <Text fontSize="14px" fontWeight="500" color="#ccc">{proj.title}</Text>
                <Link href={proj.github} isExternal>
                  <Box color="#333" _hover={{ color: "white" }}>
                    <Github size={14} />
                  </Box>
                </Link>
              </Flex>
              <Text fontSize="12px" color="#555" lineHeight="1.65" mb={5} fontWeight="300">
                {proj.description}
              </Text>
              <Flex gap={2} flexWrap="wrap">
                {proj.technologies.map((t) => (
                  <Text
                    key={t}
                    fontFamily="'DM Mono', monospace"
                    fontSize="10px"
                    color="#444"
                    letterSpacing="0.06em"
                  >
                    {t}
                  </Text>
                ))}
              </Flex>
            </MotionBox>
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  );
};

export default ProjectsSection;