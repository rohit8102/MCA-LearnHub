/**
 * MC208 – Internet of Things Lab
 * Source: MCA Semester I-IV Final-Syllabus.pdf (Pages 56–57), AKU Patna 2026-27
 */
export const MC208 = {
  code: 'MC208',
  title: 'Internet of Things Lab',
  ltp: '0:0:4',
  credits: 2,
  ia: 30,
  ese: 70,
  total: 100,
  syllabusPages: '56–57',
  objectives: [
    'Remember IoT system architecture and simulate using Cisco Packet Tracer or Node-RED.',
    'Understand sensor interfacing and apply GPIO programming with Raspberry Pi/Arduino.',
    'Apply I2C, SPI communication protocols and interface various sensors and actuators.',
    'Analyze IoT communication protocols (MQTT, CoAP) and implement web APIs for data serving.',
    'Evaluate cloud platforms and deploy end-to-end IoT applications with data visualization.',
  ],
  assignments: [
    {
      number: 1,
      title: 'Simulate IoT architecture in Packet Tracer / Node-RED',
      statement: 'Simulate an IoT system architecture using Cisco Packet Tracer or Node-RED with sensors, actuators, and cloud connectivity.',
    },
    {
      number: 2,
      title: 'DHT11/DHT22 temperature & humidity sensor with LCD',
      statement: 'Interface a DHT11/DHT22 temperature and humidity sensor with Raspberry Pi/Arduino and display readings on an LCD.',
    },
    {
      number: 3,
      title: 'Ultrasonic (HC-SR04) & IR sensors with LED/Buzzer',
      statement: 'Interface an Ultrasonic sensor (HC-SR04) for distance measurement and an IR sensor for object detection with LED/Buzzer alerts.',
    },
    {
      number: 4,
      title: 'PIR motion sensor with email/SMS alerts',
      statement: 'Interface a PIR motion sensor to detect movement and trigger an email/SMS alert using SMTPLib/Twilio API.',
    },
    {
      number: 5,
      title: 'Gas/Smoke sensor (MQ-2) with cloud alerts',
      statement: 'Interface a Gas/Smoke sensor (MQ-2) with Raspberry Pi and send alerts to a cloud platform (ThingSpeak/AWS IoT).',
    },
    {
      number: 6,
      title: 'Servo & DC motor control using PWM',
      statement: 'Interface a Servo motor and DC motor with Raspberry Pi using PWM for speed and position control.',
    },
    {
      number: 7,
      title: 'I2C interface: OLED display or MPU6050 accelerometer',
      statement: 'Implement I2C communication to interface an OLED display or MPU6050 accelerometer with Raspberry Pi.',
    },
    {
      number: 8,
      title: 'SPI interface: MCP3008 ADC or RFID reader',
      statement: 'Implement SPI communication to interface an MCP3008 ADC or RFID reader with Raspberry Pi.',
    },
    {
      number: 9,
      title: 'Home automation system with web/voice control',
      statement: 'Build a home automation system using Raspberry Pi to control LED/lights and fans via web interface/voice commands.',
    },
    {
      number: 10,
      title: 'Weather monitoring station with cloud logging',
      statement: 'Develop a weather monitoring station using multiple sensors (temperature, humidity, pressure, light) and log data to a cloud database (Firebase/MongoDB).',
    },
    {
      number: 11,
      title: 'Node-RED dashboard flow',
      statement: 'Build a Node-RED flow for IoT data ingestion, processing, and visualization with dashboard widgets.',
    },
    {
      number: 12,
      title: 'MQTT broker communication (Mosquitto / HiveMQ)',
      statement: 'Implement MQTT communication between two IoT devices (Raspberry Pi/ESP8266) using a broker (Mosquitto/HiveMQ).',
    },
    {
      number: 13,
      title: 'CoAP protocol implementation in Python',
      statement: 'Implement CoAP protocol for IoT communication using Python libraries and analyze performance.',
    },
    {
      number: 14,
      title: 'RESTful IoT web API using Flask/Django',
      statement: 'Build a RESTful web API using Flask/Django to receive sensor data and serve it to web/mobile clients.',
    },
    {
      number: 15,
      title: 'End-to-end cloud-connected IoT application',
      statement: 'Deploy an end-to-end IoT application: sensor data acquisition, edge processing on Raspberry Pi, cloud storage (AWS/Azure/ThingSpeak), and data visualization dashboard.',
    },
  ],
  outcomes: [
    'Remember IoT architecture and simulate IoT systems with sensors and cloud connectivity.',
    'Understand sensor interfacing and apply GPIO programming to read sensor data and control actuators.',
    'Apply I2C/SPI communication and interface sensors with Raspberry Pi for real-world applications.',
    'Analyze MQTT/CoAP protocols and implement RESTful APIs for IoT data communication.',
    'Evaluate cloud platforms and deploy end-to-end IoT applications with data visualization dashboards.',
  ],
  references: [],
};
