import {
  Box,
  Text,
  VStack,
  IconButton,
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  DrawerBody,
  useDisclosure,
  useBreakpointValue,
  Tooltip,
  Button,
  Flex,
} from "@chakra-ui/react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Home, User, Briefcase, Mail, Code2, Terminal } from "lucide-react";
import { useEffect, useState } from "react";

const MotionBox = motion.create(Box);

const Navigation = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const isMobile = useBreakpointValue({ base: true, md: false });
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
    { label: "Home", href: "#home", icon: <Home size={16} /> },
    { label: "About", href: "#about", icon: <User size={16} /> },
    { label: "Experience", href: "#experience", icon: <Briefcase size={16} /> },
    { label: "Stack", href: "#stack", icon: <Code2 size={16} /> },
    // { label: "Projects", href: "#projects", icon: <Terminal size={16} /> },
    { label: "Contact", href: "#contact", icon: <Mail size={16} /> },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((n) => n.href.replace("#", ""));
      let current = "home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 200) current = id;
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScroll = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    onClose();
  };

  if (!isMobile) {
    return (
      <MotionBox
        position="fixed"
        left="0"
        top="0"
        h="100vh"
        w="60px"
        zIndex={1000}
        display="flex"
        flexDir="column"
        alignItems="center"
        justifyContent="center"
        gap={1}
        borderRight="1px solid"
        borderColor="#1E1E1E"
        bg="#080808"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        {/* Logo mark */}
        {/* <Box
          position="absolute"
          top={6}
          fontFamily="'DM Mono', monospace"
          fontSize="10px"
          color="#C8FF00"
          letterSpacing="0.1em"
          // transform="rotate(-90deg)"
          transformOrigin="center"
          whiteSpace="nowrap"
        >
          PB
        </Box> */}

        <VStack spacing={1}>
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace("#", "");
            return (
              <Tooltip key={item.label} label={item.label} placement="right" hasArrow
                bg="#1A1A1A" color="white" fontSize="11px" borderRadius="4px">
                <IconButton
                  aria-label={item.label}
                  icon={item.icon}
                  variant="ghost"
                  color={isActive ? "#C8FF00" : "#555"}
                  _hover={{ color: "white", bg: "transparent" }}
                  onClick={() => handleScroll(item.href)}
                  size="sm"
                  w="40px"
                  h="40px"
                  borderRadius="6px"
                  bg={isActive ? "rgba(200,255,0,0.06)" : "transparent"}
                />
              </Tooltip>
            );
          })}
        </VStack>

        {/* Line indicator */}
        <Box
          position="absolute"
          bottom={6}
          w="20px"
          h="1px"
          bg="#1E1E1E"
        />
      </MotionBox>
    );
  }

  return (
    <>
      <MotionBox
        position="fixed"
        top={0}
        left={0}
        right={0}
        zIndex={1000}
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        px={5}
        h="52px"
        bg="rgba(8,8,8,0.9)"
        backdropFilter="blur(12px)"
        borderBottom="1px solid #1E1E1E"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* <Text fontFamily="'DM Mono', monospace" fontSize="13px" color="#C8FF00" letterSpacing="0.08em">
          PB
        </Text> */}
        <IconButton
          aria-label="Open menu"
          icon={<Menu size={18} />}
          variant="ghost"
          color="#888"
          _hover={{ color: "white", bg: "transparent" }}
          onClick={onOpen}
          size="sm"
        />
      </MotionBox>

      <Drawer isOpen={isOpen} placement="right" onClose={onClose} size="xs">
        <DrawerOverlay bg="rgba(0,0,0,0.7)" backdropFilter="blur(4px)" />
        <DrawerContent bg="#0F0F0F" borderLeft="1px solid #1E1E1E" maxW="220px">
          <DrawerCloseButton color="#555" _hover={{ color: "white" }} top={4} right={4} />
          <DrawerBody pt={14} px={6}>
            <VStack spacing={1} align="stretch">
              {navItems.map((item) => (
                <Button
                  key={item.label}
                  variant="ghost"
                  justifyContent="flex-start"
                  color="#888"
                  fontFamily="'DM Mono', monospace"
                  fontSize="12px"
                  fontWeight="400"
                  letterSpacing="0.06em"
                  leftIcon={item.icon}
                  _hover={{ color: "white", bg: "rgba(255,255,255,0.04)" }}
                  onClick={() => handleScroll(item.href)}
                  h="40px"
                  borderRadius="6px"
                >
                  {item.label.toLowerCase()}
                </Button>
              ))}
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default Navigation;