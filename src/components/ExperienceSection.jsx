import { Box, Text, VStack, HStack, Flex, Grid } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { MapPin, ArrowUpRight } from "lucide-react";

const MotionBox = motion.create(Box);

const ExperienceSection = () => {
  const experiences = [{
      title: "Frontend & Mobile Engineer",
      company: "Corestep MFB",
      location: "Ikeja, Lagos",
      period: "2025 - Present",
      type: "Full-time",
      description:
        "",
      highlights: [
       "",""
      ],
      technologies: ["React", "Next.js", "TypeScript", "Redux", "Chakra UI", "Figma"],
      index: "01",
    },
    {
      title: "Frontend Engineer",
      company: "Vatebra Ltd.",
      location: "Lekki, Lagos",
      period: "2023 - 2025",
      type: "Full-time",
      description:
        "Delivered multiple government web platforms and enterprise applications. Led design-to-code implementation with React and Next.js, participated in JAD sessions and architecture reviews. Drove improvements to team coding standards through monthly tech meetings and systematic code reviews.",
      highlights: [
        "Government platforms serving thousands of daily users",
        "API integration with Swagger UI & Postman",
        "Design system implementation from Adobe XD & Figma specs",
        "Cross-functional team collaboration across product and backend",
      ],
      technologies: ["React", "Next.js", "TypeScript", "Redux", "Chakra UI", "Figma"],
      index: "02",
    },
    {
      title: "Frontend Developer",
      company: "Krevus",
      location: "Remote",
      period: "Aug 2023 - Feb 2024",
      type: "Contract",
      description:
        "Built a fintech web application streamlining access to quick loans. Collaborated closely with UX/UI designers to implement a full design system, and drove code quality improvements through weekly review cycles.",
      highlights: [
        "Fintech loan application with responsive MUI design system",
        "Weekly code review cycles - measurable quality lift",
        "Component library used across multiple product screens",
      ],
      technologies: ["React", "JavaScript", "Material UI", "Git", "Figma"],
      index: "03",
    },
    {
      title: "Frontend Developer",
      company: "Intelligence Technologies",
      location: "Lagos, Nigeria",
      period: "Mar 2021 - Oct 2021",
      type: "Internship",
      description:
        "Contributed to an online Health Insurance Marketplace reaching 10,000+ individuals across Nigeria. Also built an e-commerce platform with bidding functionality using WordPress and accessible plugin ecosystem.",
      highlights: [
        "Health insurance marketplace for 10,000+ Nigerians",
        "WordPress e-commerce with bidding functionality",
        "Accessible, standards-compliant implementation",
      ],
      technologies: ["React", "Redux", "Material UI", "WordPress"],
      index: "04",
    },
  ];

  return (
    <Box
      id="experience"
      minH="100vh"
      pl={{ base: 6, md: "100px" }}
      pr={{ base: 6, md: "60px" }}
      py={24}
      position="relative"
    >
      {/* Section label */}
      <Flex alignItems="center" gap={3} mb={16}>
        <Text fontFamily="'DM Mono', monospace" fontSize="10px" color="#C8FF00" letterSpacing="0.2em">
          03
        </Text>
        <Box w="30px" h="1px" bg="#C8FF00" opacity={0.4} />
        <Text fontFamily="'DM Mono', monospace" fontSize="10px" color="#444" letterSpacing="0.2em">
          EXPERIENCE
        </Text>
      </Flex>

      <Grid templateColumns={{ base: "1fr", md: "300px 1fr" }} gap={16} alignItems="start">
        {/* Sticky heading */}
        <Box position={{ md: "sticky" }} top={{ md: "100px" }}>
          <Text
            fontFamily="'Fraunces', serif"
            fontSize={{ base: "32px", md: "44px" }}
            fontWeight="300"
            lineHeight="1.1"
            color="white"
            letterSpacing="-0.01em"
          >
            Where I've
            <br />
            <Text as="span" fontStyle="italic" color="#8A9BAD">shipped.</Text>
          </Text>
          <Text fontSize="13px" color="#444" mt={4} fontWeight="300" lineHeight="1.7">
            Each role added a distinct dimension. From civic infrastructure to fintech to healthtech.
          </Text>
        </Box>

        {/* Timeline */}
        <VStack spacing={0} align="stretch" position="relative">
          {/* Timeline line */}
          <Box
            position="absolute"
            left="0"
            top={0}
            bottom={0}
            w="1px"
            bg="#1E1E1E"
            display={{ base: "none", md: "block" }}
          />

          {experiences.map((exp, i) => (
            <MotionBox
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              position="relative"
              pl={{ base: 0, md: 10 }}
              pb={i < experiences.length - 1 ? 14 : 0}
              _before={{
                content: '""',
                position: "absolute",
                left: "-4px",
                top: "6px",
                w: "9px",
                h: "9px",
                borderRadius: "50%",
                bg: i === 0 ? "#C8FF00" : "#2A2A2A",
                border: "1px solid",
                borderColor: i === 0 ? "#C8FF00" : "#333",
                display: { base: "none", md: "block" },
              }}
            >
              {/* Header row */}
              <Flex justify="space-between" align="flex-start" mb={4} flexWrap="wrap" gap={2}>
                <Box>
                  <Flex align="center" gap={2} mb={1}>
                    <Text
                      fontFamily="'DM Mono', monospace"
                      fontSize="9px"
                      color="#444"
                      letterSpacing="0.15em"
                    >
                      {exp.index}
                    </Text>
                    <Box
                      fontFamily="'DM Mono', monospace"
                      fontSize="9px"
                      color={exp.type === "Full-time" ? "#C8FF00" : "#555"}
                      border="1px solid"
                      borderColor={exp.type === "Full-time" ? "rgba(200,255,0,0.3)" : "#2A2A2A"}
                      borderRadius="2px"
                      px={2}
                      py="2px"
                      letterSpacing="0.1em"
                    >
                      {exp.type.toUpperCase()}
                    </Box>
                  </Flex>
                  <Text fontSize="18px" fontWeight="500" color="white" lineHeight="1.2">
                    {exp.title}
                  </Text>
                  <Text
                    fontFamily="'Fraunces', serif"
                    fontSize="16px"
                    fontWeight="300"
                    fontStyle="italic"
                    color="#8A9BAD"
                    mt="2px"
                  >
                    {exp.company}
                  </Text>
                </Box>

                <VStack align="flex-end" spacing={1}>
                  <Text fontFamily="'DM Mono', monospace" fontSize="11px" color="#555">
                    {exp.period}
                  </Text>
                  <Flex align="center" gap={1}>
                    <MapPin size={11} color="#444" />
                    <Text fontFamily="'DM Mono', monospace" fontSize="11px" color="#444">
                      {exp.location}
                    </Text>
                  </Flex>
                </VStack>
              </Flex>

              {/* Description */}
              <Text fontSize="14px" color="#666" lineHeight="1.75" fontWeight="300" mb={5}>
                {exp.description}
              </Text>

              {/* Highlights */}
              <VStack align="flex-start" spacing={2} mb={5}>
                {exp.highlights.map((h, hi) => (
                  <Flex key={hi} align="flex-start" gap={3}>
                    <Text color="#C8FF00" fontSize="12px" mt="3px" lineHeight="1">—</Text>
                    <Text fontSize="13px" color="#666" lineHeight="1.6">
                      {h}
                    </Text>
                  </Flex>
                ))}
              </VStack>

              {/* Tech tags */}
              <Flex gap={2} flexWrap="wrap">
                {exp.technologies.map((t) => (
                  <Box
                    key={t}
                    fontFamily="'DM Mono', monospace"
                    fontSize="10px"
                    color="#555"
                    border="1px solid #222"
                    borderRadius="3px"
                    px={2}
                    py="3px"
                    letterSpacing="0.06em"
                  >
                    {t}
                  </Box>
                ))}
              </Flex>

              {/* Divider */}
              {i < experiences.length - 1 && (
                <Box mt={14} h="1px" bg="#1A1A1A" />
              )}
            </MotionBox>
          ))}
        </VStack>
      </Grid>
    </Box>
  );
};

export default ExperienceSection;