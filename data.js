/* =============================================================

   YOUR CONTENT LIVES HERE.
   Edit the strings below and the whole site updates.
   Lines marked TODO are placeholders — replace with your real info.
   ============================================================= */

window.PROFILE = {
  name: "Rakesh Kanabur",
  role: "Embedded Software Developer",
  location: "Bangalore, India",
  tagline: "I build reliable embedded systems, connected IoT devices, and responsive embedded interfaces.",

  links: {
    email: "rakeshkanabur0@gmail.com",
    linkedin: "https://www.linkedin.com/in/rakesh-kanabur-112b22261",
    github: "https://github.com/rakeshkanabur3",
    resume: ""
  },

  about: [
    "Embedded Software Developer with hands-on experience in ESP32 firmware, BLE and Wi-Fi IoT systems, and LVGL GUI development. I work across C/C++, FreeRTOS, UART, SPI, and I2C integration, with a focus on real-time debugging and dependable device behavior.",
    "I have delivered 5+ production IoT products across smart home, health technology, and industrial domains. My approach covers the full software lifecycle, including unit testing, integration testing, hardware bring-up, and clear, reliable code."
  ],

  // Numbers shown under the hero. Delete any you don't want.
  stats: [
    { value: "5+", label: "IoT products" },
    { value: "3+", label: "Years embedded" },
    { value: "10+", label: "PCB assemblies tested" }
  ],

  // Skill groups — add, remove or rename freely
  skills: [
    { group: "Languages", items: ["C", "C++", "Embedded C" ,"Python"] },
    { group: "Microcontrollers", items: ["ESP32", "STM32", "ARM Cortex-M", "ATmega328P"] },
    { group: "Microprocessor", items: ["Raspberry Pi", "Linux"] },
    { group: "RTOS & Frameworks", items: ["FreeRTOS", "LVGL", "ESP-IDF", "Arduino"] },
    { group: "Connectivity & Protocols", items: ["BLE", "Wi-Fi", "UART", "SPI", "I2C", "MQTT"] },
    { group: "Hardware & Displays", items: ["TFT/LCD", "ECG/PPG", "Sensors", "PCB Testing"] },
    { group: "Development Practices", items: ["Unit Testing", "Integration Testing", "Hardware Debugging", "Git"] }
  ],

  // Work / internships / education — newest first
  timeline: [
    {
      period: "Oct 2026 — Present",
      title: "Embedded Engineer",
      org: "Loctell Solutions pvt Ltd — Bangalore — Onsite",
      points: [
        "Access and Manage Raspberry Pi Linux servers remotely over SSH using PuTTY for device configuration, debugging, and deployment.",
        "Configure camera and networking settings as part of device integration.",
        "Develop and test firmware for embedded products, including test planning and verification of functionality."
      ]
    },
    {
      period: "Dec 2025 — Present",
      title: "Embedded Software Developer",
      org: "Rosette Smart Life — Manipal, Udupi — Onsite",
      points: [
        "Developed production-ready firmware for 5 ESP32-based IoT devices across electronic, food, subsea, ECG/PPG, and industrial use cases using C/C++.",
        "Implemented FreeRTOS task scheduling for concurrent BLE communication and sensor data handling, improving responsiveness and stability.",
        "Built BLE and Wi-Fi connectivity for real-time communication and secure cloud data transfer.",
        "Created multi-screen LVGL interfaces on TFT/LCD displays with touch navigation, event handling, and responsive design.",
        "Integrated sensors and peripherals through UART, SPI, and I2C, resolving hardware-software issues to improve firmware stability.",
        "Developed unit and integration tests for firmware projects and verified behavior with oscilloscopes, logic analyzers, and serial tools."
      ]
    },
    {
      period: "5 Months",
      title: "Electronics Engineer",
      org: "Electromech — Bangalore — Onsite",
      points: [
        "Tested and validated 10+ PCB assemblies, identifying electrical faults before production and reducing rework costs.",
        "Debugged microcontroller-based hardware with oscilloscopes and multimeters, resolving 15+ hardware issues across product lines.",
        "Supported end-to-end hardware integration and system testing against design specifications.",
        "Contributed to product verification and electronics diagnostics, enabling on-time delivery of multiple production batches."
      ]
    },
    {
      period: "1.2 Years",
      title: "Embedded Systems Intern",
      org: "Indian Institute of Embedded Systems — Bangalore",
      points: [
        "Developed embedded programs using Embedded C on ARM Cortex-M and STM32 microcontrollers.",
        "Implemented UART, SPI, and I2C communication protocol drivers from scratch on STM32 platforms.",
        "Assisted with hardware-software integration and embedded-system debugging for lab-based projects."
      ]
    },
    {
      period: "2020 — 2024",
      title: "Bachelor of Engineering — Electronics & Communication Engineering",
      org: "BGMIT, Mudhol, Karnataka",
      points: ["Built a foundation in embedded systems, electronics, communication protocols, and microcontroller-based development."]
    }
  ],

  // Projects — 2 to 6 is the sweet spot
  projects: [
    {
      name: "Fopeak — Smart Productivity Device",
      blurb: "Production-ready ESP32 firmware for a smart productivity device with connected sensing, an LVGL interface, and remote monitoring.",
      tags: ["ESP32", "LVGL", "BLE", "Wi-Fi", "I2C", "FreeRTOS"],
      link: "",        // live demo URL, or ""
      code: "",        // repo URL, or ""
      accent: "blue"   // blue | violet | cyan | amber
    },
    {
      name: "Sushena — ECG & PPG Health Monitor",
      blurb: "Real-time ECG and PPG biosignal acquisition on ESP32, with live waveform display, BLE transmission, and signal-quality validation.",
      tags: ["ESP32", "BLE", "LVGL", "SPI", "I2C", "ECG/PPG"],
      link: "",
      code: "",
      accent: "violet"
    },
    {
      name: "Mindsyn — Connected IoT Device",
      blurb: "Hybrid ESP32 firmware for real-time sensor acquisition and processing, with concurrent BLE and Wi-Fi operations managed by FreeRTOS.",
      tags: ["ESP32", "BLE", "Wi-Fi", "FreeRTOS", "C/C++", "UART"],
      link: "",
      code: "",
      accent: "cyan"
    },
    {
      name: "Fabrifresh — Environmental Monitoring",
      blurb: "IoT firmware for continuous temperature and humidity monitoring, with MQTT publishing over a stable Wi-Fi connection.",
      tags: ["ESP32", "MQTT", "Wi-Fi", "I2C", "C/C++"],
      link: "",
      code: "",
      accent: "amber"
    },
    {
      name: "Bluetooth Controlled Cleaning Robot",
      blurb: "Arduino UNO and HC-05 Bluetooth robot prototype with responsive motor control for forward, reverse, and turning commands.",
      tags: ["Arduino UNO", "ATmega328P", "HC-05", "Bluetooth", "Motor Control"],
      link: "",
      code: "",
      accent: "blue"
    }
  ],

  contactNote: "Open to embedded software, firmware, and IoT engineering opportunities."}
  