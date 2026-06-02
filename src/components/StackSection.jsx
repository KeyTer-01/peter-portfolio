import { Box, Text, VStack, HStack, Flex, Grid, SimpleGrid } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { Monitor, Smartphone, Brain, Server, Zap } from "lucide-react";

const MotionBox = motion.create(Box);

const StackCard = ({ icon, title, accent, items, note, index }) => (
  <MotionBox
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.08 }}
    viewport={{ once: true }}
    border="1px solid #1E1E1E"
    p={6}
    position="relative"
    _hover={{ borderColor: "#2A2A2A" }}
    transition_all="border-color 0.2s"
    bg="#0A0A0A"
  >
    {/* Index */}
    <Text
      position="absolute"
      top={4}
      right={5}
      fontFamily="'DM Mono', monospace"
      fontSize="10px"
      color="#2A2A2A"
      letterSpacing="0.1em"
    >
      {String(index + 1).padStart(2, "0")}
    </Text>

    <Flex align="center" gap={3} mb={5}>
      <Box color={accent}>{icon}</Box>
      <Text
        fontFamily="'DM Mono', monospace"
        fontSize="11px"
        color={accent}
        letterSpacing="0.12em"
      >
        {title}
      </Text>
    </Flex>

    <Flex flexWrap="wrap" gap={2} mb={note ? 4 : 0}>
      {items.map((item) => (
        <Box
          key={item.name}
          fontFamily="'DM Sans', sans-serif"
          fontSize="13px"
          color={item.proficient ? "#aaa" : "#555"}
          border="1px solid"
          borderColor={item.proficient ? "#2A2A2A" : "#1A1A1A"}
          borderRadius="3px"
          px={2.5}
          py={1}
        >
          {item.name}
        </Box>
      ))}
    </Flex>

    {note && (
      <Text fontFamily="'DM Mono', monospace" fontSize="10px" color="#444" letterSpacing="0.08em" mt={3}>
        ↗ {note}
      </Text>
    )}
  </MotionBox>
);

const StackSection = () => {
  const stacks = [
    {
      icon: <Monitor size={16} />,
      title: "WEB FRONTEND",
      accent: "#C8FF00",
      items: [
        { name: "React", proficient: true },
        { name: "Next.js", proficient: true },
        { name: "TypeScript", proficient: true },
        { name: "Redux / Zustand", proficient: true },
        { name: "Chakra UI", proficient: true },
        { name: "Framer Motion", proficient: true },
        { name: "Tailwind CSS", proficient: true },
        { name: "Material UI", proficient: true },
      ],
    },
    {
      icon: <Smartphone size={16} />,
      title: "MOBILE",
      accent: "#7EB8FF",
      items: [
        { name: "React Native", proficient: true },
        { name: "Expo", proficient: true },
        { name: "iOS & Android", proficient: true },
        { name: "React Navigation", proficient: true },
      ],
      note: "Cross-platform with shared web codebase",
    },
    {
      icon: <Brain size={16} />,
      title: "AI ENGINEERING",
      accent: "#FF9F7E",
      items: [
        { name: "OpenAI API", proficient: false },
        { name: "LangChain", proficient: false },
        { name: "Anthropic API", proficient: false },
        { name: "Prompt Engineering", proficient: false },
        { name: "RAG Systems", proficient: false },
        { name: "AI-powered UIs", proficient: true },
      ],
      note: "Actively building",
    },
    {
      icon: <Server size={16} />,
      title: "BACKEND",
      accent: "#B4A0FF",
      items: [
        { name: "Node.js", proficient: false },
        { name: "Python", proficient: false },
        { name: "FastAPI", proficient: false },
        { name: "PostgreSQL", proficient: false },
        { name: "REST APIs", proficient: true },
        { name: "Postman / Swagger", proficient: true },
      ],
      note: "Expanding beyond the client",
    },
    {
      icon: <Zap size={16} />,
      title: "TOOLING & WORKFLOW",
      accent: "#888",
      items: [
        { name: "Git / GitHub", proficient: true },
        { name: "Figma", proficient: true },
        { name: "Adobe XD", proficient: true },
        { name: "Vercel", proficient: true },
        { name: "VS Code", proficient: true },
        { name: "Jira / Linear", proficient: true },
      ],
    },
  ];

  return (
    <Box
      id="stack"
      pl={{ base: 6, md: "100px" }}
      pr={{ base: 6, md: "60px" }}
      py={24}
      position="relative"
    >
      {/* Section label */}
      <Flex alignItems="center" gap={3} mb={16}>
        <Text fontFamily="'DM Mono', monospace" fontSize="10px" color="#C8FF00" letterSpacing="0.2em">
          04
        </Text>
        <Box w="30px" h="1px" bg="#C8FF00" opacity={0.4} />
        <Text fontFamily="'DM Mono', monospace" fontSize="10px" color="#444" letterSpacing="0.2em">
          STACK
        </Text>
      </Flex>

      <Flex flexDirection={{ base: "column", md: "row" }} justify="space-between" align="flex-start" mb={14} gap={8}>
        <Text
          fontFamily="'Fraunces', serif"
          fontSize={{ base: "32px", md: "44px" }}
          fontWeight="300"
          lineHeight="1.1"
          color="white"
          letterSpacing="-0.01em"
          maxW="400px"
        >
          Tools of the{" "}
          <Text as="span" fontStyle="italic" color="#8A9BAD">trade.</Text>
        </Text>
        <Text fontSize="14px" color="#555" lineHeight="1.7" maxW="340px" fontWeight="300" mt={{ base: 0, md: 2 }}>
          Dimmed items are actively being learned.
          Bright items I've shipped in production.
        </Text>
      </Flex>

      <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} gap={4}>
        {stacks.map((s, i) => (
          <StackCard key={s.title} {...s} index={i} />
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default StackSection;