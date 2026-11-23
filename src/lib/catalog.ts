export type CategoryName = "Smartphone" | "Laptop & PC" | "AC" | "Refrigerator" | "TV" | "Washing Machine" | "Electrical";
export type IconName = "phone" | "laptop" | "snow" | "fridge" | "tv" | "washer" | "bolt" | "search" | "calendar" | "tools" | "shield" | "arrow" | "check" | "pin" | "clock" | "menu" | "close";

export const categories: { name: CategoryName; icon: IconName; tone: string }[] = [
  { name: "Smartphone", icon: "phone", tone: "peach" },
  { name: "Laptop & PC", icon: "laptop", tone: "blue" },
  { name: "AC", icon: "snow", tone: "mint" },
  { name: "Refrigerator", icon: "fridge", tone: "lavender" },
  { name: "TV", icon: "tv", tone: "yellow" },
  { name: "Washing Machine", icon: "washer", tone: "pink" },
  { name: "Electrical", icon: "bolt", tone: "green" },
];

export type Service = {
  id: string;
  title: string;
  category: CategoryName;
  description: string;
  image?: string;
  basePrice: number;
  estimatedDuration: string;
  serviceMode: "Home Visit" | "Shop Drop-off";
  serviceArea: string;
  technicianName: string;
  technicianBio?: string;
  technicianImage?: string;
  technicianArea?: string;
  icon: IconName;
  tone: string;
};

// Preview content for the initial UI. The production catalog will come from approved MongoDB services.
export const services: Service[] = [
  { id: "phone-screen", title: "Phone Screen Replacement", category: "Smartphone", description: "Cracked glass or an unresponsive display? Get your screen carefully replaced and your phone checked before you take it home.", basePrice: 35, estimatedDuration: "1–2 hours", serviceMode: "Shop Drop-off", serviceArea: "Dhanmondi, Dhaka", technicianName: "Arif Rahman", technicianBio: "Mobile repair specialist with 7 years of hands-on experience.", icon: "phone", tone: "peach" },
  { id: "laptop-care", title: "Laptop Tune-up & Repair", category: "Laptop & PC", description: "Slow startup, overheating or a stubborn hardware issue? A full diagnostic and practical repair plan for your laptop.", basePrice: 45, estimatedDuration: "2–3 hours", serviceMode: "Shop Drop-off", serviceArea: "Banani, Dhaka", technicianName: "Samira Khan", technicianBio: "Computer hardware technician focused on careful diagnosis and lasting fixes.", icon: "laptop", tone: "blue" },
  { id: "ac-service", title: "AC Deep Cleaning & Service", category: "AC", description: "Restore cool, clean airflow with a thorough AC clean, filter check and performance inspection at your home.", basePrice: 55, estimatedDuration: "2–3 hours", serviceMode: "Home Visit", serviceArea: "Gulshan, Dhaka", technicianName: "Tanvir Kabir", technicianBio: "Home appliance technician serving Dhaka households for over 8 years.", icon: "snow", tone: "mint" },
  { id: "fridge-fix", title: "Refrigerator Cooling Repair", category: "Refrigerator", description: "Get to the cause of poor cooling, leaks or unusual noises with a complete refrigerator inspection and repair.", basePrice: 60, estimatedDuration: "2–4 hours", serviceMode: "Home Visit", serviceArea: "Mirpur, Dhaka", technicianName: "Tanvir Kabir", technicianBio: "Home appliance technician serving Dhaka households for over 8 years.", icon: "fridge", tone: "lavender" },
  { id: "tv-display", title: "TV Display Diagnostics", category: "TV", description: "Picture problems, sound issues or a TV that will not power on? Find the fault before committing to a repair.", basePrice: 40, estimatedDuration: "1–2 hours", serviceMode: "Home Visit", serviceArea: "Uttara, Dhaka", technicianName: "Arif Rahman", technicianBio: "Electronics repair specialist with 7 years of hands-on experience.", icon: "tv", tone: "yellow" },
  { id: "washer-repair", title: "Washing Machine Repair", category: "Washing Machine", description: "Leaks, spin failures and noisy cycles are easier to solve with an experienced technician at your door.", basePrice: 50, estimatedDuration: "2–3 hours", serviceMode: "Home Visit", serviceArea: "Mohammadpur, Dhaka", technicianName: "Samira Khan", technicianBio: "Appliance technician focused on careful diagnosis and lasting fixes.", icon: "washer", tone: "pink" },
  { id: "charging-port", title: "Phone Charging Port Repair", category: "Smartphone", description: "Intermittent charging or a loose cable connection? Have the port inspected, cleaned or replaced.", basePrice: 30, estimatedDuration: "1–2 hours", serviceMode: "Shop Drop-off", serviceArea: "Dhanmondi, Dhaka", technicianName: "Arif Rahman", technicianBio: "Mobile repair specialist with 7 years of hands-on experience.", icon: "phone", tone: "peach" },
  { id: "pc-build", title: "Desktop PC Diagnostics", category: "Laptop & PC", description: "A complete hardware and software check for desktops that crash, overheat or refuse to start.", basePrice: 38, estimatedDuration: "2–3 hours", serviceMode: "Shop Drop-off", serviceArea: "Banani, Dhaka", technicianName: "Samira Khan", technicianBio: "Computer hardware technician focused on careful diagnosis and lasting fixes.", icon: "laptop", tone: "blue" },
  { id: "ac-install", title: "AC Installation Check", category: "AC", description: "Get a reliable installation check, safe mounting review and airflow test for your air conditioner.", basePrice: 65, estimatedDuration: "2–4 hours", serviceMode: "Home Visit", serviceArea: "Gulshan, Dhaka", technicianName: "Tanvir Kabir", technicianBio: "Home appliance technician serving Dhaka households for over 8 years.", icon: "snow", tone: "mint" },
  { id: "fridge-maintenance", title: "Fridge Maintenance Visit", category: "Refrigerator", description: "Keep your refrigerator running efficiently with a cleaning and temperature performance check.", basePrice: 42, estimatedDuration: "1–2 hours", serviceMode: "Home Visit", serviceArea: "Mirpur, Dhaka", technicianName: "Tanvir Kabir", technicianBio: "Home appliance technician serving Dhaka households for over 8 years.", icon: "fridge", tone: "lavender" },
  { id: "wiring-check", title: "Home Wiring Safety Check", category: "Electrical", description: "A careful inspection of switches, sockets and wiring with clear advice on any needed repairs.", basePrice: 48, estimatedDuration: "2–3 hours", serviceMode: "Home Visit", serviceArea: "Uttara, Dhaka", technicianName: "Arif Rahman", technicianBio: "Electronics and electrical repair specialist with 7 years of experience.", icon: "bolt", tone: "green" },
  { id: "washer-service", title: "Washing Machine Service", category: "Washing Machine", description: "A preventive service for your washer with cleaning, hose checks and a full test cycle.", basePrice: 45, estimatedDuration: "1–2 hours", serviceMode: "Home Visit", serviceArea: "Mohammadpur, Dhaka", technicianName: "Samira Khan", technicianBio: "Appliance technician focused on careful diagnosis and lasting fixes.", icon: "washer", tone: "pink" },
];
